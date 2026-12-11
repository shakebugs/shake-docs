---
id: deobfuscation
title: Deobfuscate
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


> Crash reports are a lot more useful when you see your deobfuscated stack traces.

<p class="p2 mt-40">
You're viewing the Android docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/symbolicate">iOS</a>&nbsp;
<a href="/docs/flutter/crash-reports/debug-files">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/debug-files">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/debug-files">Web</a>&nbsp;
</p>

## Introduction 

Android is using R8 tool to shrink, obfuscate and optimize your code when app is built in release mode - this makes crash stack traces hard to read.
Shake allows you to upload build's _mapping.txt_ files so you can see deobfuscated stack traces on the Shake dashboard.

## Upload manually to Shake dashboard

By default, the _mapping.txt_ file is created in your app's build directory: _project/app/build/outputs/mapping/release/mapping.txt_.

To upload your app's mapping files to the Shake dashboard:

1. Visit [Workspace administration → Apps](https://app.shakebugs.com/administration)
1. Click your app name to expand it
1. Select **Crashes** menu and click **Choose a file** button
1. Drag and drop your _mapping.txt_ file there

## Upload automatically

To upload the mapping file after your builds, add the upload script to your app module as a new file, and apply it from your build file.

Create the file next to your app's build file, and paste the script into it:

<Tabs
groupId="gradle-dsl"
defaultValue="groovy"
values={[
{ label: 'Groovy', value: 'groovy'},
{ label: 'Kotlin DSL', value: 'kotlin'},
]
}>

<TabItem value="groovy">

```groovy title="app/upload_mapper_task.gradle"
import org.gradle.api.tasks.StopExecutionException

def shakeApiKey = System.getenv('SHAKE_API_KEY_ANDROID') ?: System.getenv('SHAKE_API_KEY') ?: 'app-api-key'
def shakeEndpointUrl = System.getenv('SHAKE_ENDPOINT_URL') ?: 'https://api.shakebugs.com'
def shakeFailBuildOnError = ['1', 'true'].contains(System.getenv('SHAKE_FAIL_BUILD_ON_ERROR'))

androidComponents {
    onVariants(selector().all()) { variant ->
        // Only a variant that runs R8 has a mapping file of its own. Without this check an old mapping.txt, left in the
        // build directory from a time minification was on, would be uploaded on every build.
        if (!variant.minifyEnabled) return

        def variantName = variant.name
        def taskSuffix = variantName.substring(0, 1).toUpperCase() + variantName.substring(1)
        def variantAppId = variant.applicationId
        def variantOutput = variant.outputs.isEmpty() ? null : variant.outputs.first()
        def isDebugType = variant.buildType?.startsWith('debug')
        def uploadStatus = new ByteArrayOutputStream()

        def upload = tasks.register("shakeUploadMappingFile${taskSuffix}", Exec) {
            group = 'shake'
            description = "Uploads the mapping file of ${variantName} to Shake."
            ignoreExitValue = true
            standardOutput = uploadStatus

            doFirst {
                def mappingFile = project.layout.buildDirectory.file("outputs/mapping/${variantName}/mapping.txt").get().asFile
                if (!mappingFile.exists()) {
                    logger.info("SHAKE_SCRIPT: no mapping file for ${variantName}, nothing to upload.")
                    throw new StopExecutionException()
                }

                if (shakeApiKey == 'app-api-key') {
                    def message = 'SHAKE_SCRIPT: no api key, the mapping file is not uploaded. Set SHAKE_API_KEY_ANDROID or replace app-api-key.'
                    if (isDebugType) logger.info(message) else logger.warn(message)
                    throw new StopExecutionException()
                }

                def versionName = variantOutput?.versionName?.getOrNull()
                def versionCode = variantOutput?.versionCode?.getOrNull()
                if (!versionName || versionCode == null) {
                    logger.warn("SHAKE_SCRIPT: the version of ${variantName} is not known, the mapping file is not uploaded.")
                    throw new StopExecutionException()
                }

                logger.lifecycle("SHAKE_SCRIPT: uploading ${mappingFile}")
                commandLine('curl', '--silent', '--output', '/dev/null', '--write-out', '%{http_code}',
                        '-X', 'POST', "${shakeEndpointUrl}/api/2.0/crash_reporting/app_debug_file",
                        '-H', "X-API-KEY: ${shakeApiKey}", '-H', 'X-OS: Android', '-H', 'X-PLATFORM: Android',
                        '-H', "X-APP-ID: ${variantAppId.get()}",
                        '-F', "app_version_code=${versionCode}", '-F', "app_version_name=${versionName}",
                        '-F', "file=@${mappingFile.absolutePath}")
            }

            doLast {
                def status = uploadStatus.toString().trim()
                if (status == '200') {
                    logger.lifecycle('SHAKE_SCRIPT: mapping file uploaded successfully.')
                } else {
                    def message = "SHAKE_SCRIPT: err: mapping file not uploaded. Status code is ${status ?: 'unknown'}"
                    if (shakeFailBuildOnError) throw new GradleException(message)
                    logger.warn(message)
                }
            }
        }

        // package covers installing from the IDE, assemble and bundle cover the command line.
        tasks.matching {
            it.name == "assemble${taskSuffix}" || it.name == "package${taskSuffix}" || it.name == "bundle${taskSuffix}"
        }.configureEach {
            finalizedBy(upload)
        }
    }
}
```

Then add this line at the end of your _build.gradle_:

```groovy title="app/build.gradle"
// highlight-next-line
apply from: 'upload_mapper_task.gradle'
```

</TabItem>

<TabItem value="kotlin">

```kotlin title="app/upload_mapper_task.gradle.kts"
import groovy.lang.Closure
import org.codehaus.groovy.runtime.InvokerHelper
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.StopExecutionException
import java.io.ByteArrayOutputStream

fun shakeEnv(name: String): String? = System.getenv(name)?.takeIf { it.isNotEmpty() }

val shakeApiKey = shakeEnv("SHAKE_API_KEY_ANDROID") ?: shakeEnv("SHAKE_API_KEY") ?: "app-api-key"
val shakeEndpointUrl = shakeEnv("SHAKE_ENDPOINT_URL") ?: "https://api.shakebugs.com"
val shakeFailBuildOnError = listOf("1", "true").contains(System.getenv("SHAKE_FAIL_BUILD_ON_ERROR"))

// A script applied with apply(from = ...) cannot use the types of the Android Gradle plugin, so its objects are read by name.
fun Any.shakeProperty(name: String): Any? = InvokerHelper.getProperty(this, name)

val shakeAndroidComponents = extensions.getByName("androidComponents")
val shakeVariantSelector = InvokerHelper.invokeMethod(shakeAndroidComponents, "selector", null)
val shakeAllVariants = InvokerHelper.invokeMethod(shakeVariantSelector, "all", null)

val shakeOnVariant = object : Closure<Unit>(this) {
    @Suppress("unused", "UNCHECKED_CAST")
    fun doCall(variant: Any) = shakeRegisterUpload(variant)
}
InvokerHelper.invokeMethod(shakeAndroidComponents, "onVariants", arrayOf(shakeAllVariants, shakeOnVariant))

@Suppress("UNCHECKED_CAST")
fun shakeRegisterUpload(variant: Any) {
    // Only a variant that runs R8 has a mapping file of its own. Without this check an old mapping.txt, left in the
    // build directory from a time minification was on, would be uploaded on every build.
    if (variant.shakeProperty("minifyEnabled") != true) return

    val variantName = variant.shakeProperty("name") as String
    val taskSuffix = variantName.replaceFirstChar { it.uppercase() }
    val variantAppId = variant.shakeProperty("applicationId") as Provider<String>
    val variantOutput = (variant.shakeProperty("outputs") as List<Any>).firstOrNull()
    val isDebugType = (variant.shakeProperty("buildType") as String?)?.startsWith("debug") == true
    val uploadStatus = ByteArrayOutputStream()

    val upload = tasks.register<Exec>("shakeUploadMappingFile$taskSuffix") {
        group = "shake"
        description = "Uploads the mapping file of $variantName to Shake."
        isIgnoreExitValue = true
        standardOutput = uploadStatus

        doFirst {
            val mappingFile = project.layout.buildDirectory.file("outputs/mapping/$variantName/mapping.txt").get().asFile
            if (!mappingFile.exists()) {
                logger.info("SHAKE_SCRIPT: no mapping file for $variantName, nothing to upload.")
                throw StopExecutionException()
            }

            if (shakeApiKey == "app-api-key") {
                val message = "SHAKE_SCRIPT: no api key, the mapping file is not uploaded. Set SHAKE_API_KEY_ANDROID or replace app-api-key."
                if (isDebugType) logger.info(message) else logger.warn(message)
                throw StopExecutionException()
            }

            val versionName = (variantOutput?.shakeProperty("versionName") as Provider<String>?)?.orNull
            val versionCode = (variantOutput?.shakeProperty("versionCode") as Provider<Int>?)?.orNull
            if (versionName.isNullOrEmpty() || versionCode == null) {
                logger.warn("SHAKE_SCRIPT: the version of $variantName is not known, the mapping file is not uploaded.")
                throw StopExecutionException()
            }

            logger.lifecycle("SHAKE_SCRIPT: uploading $mappingFile")
            commandLine(
                "curl", "--silent", "--output", "/dev/null", "--write-out", "%{http_code}",
                "-X", "POST", "$shakeEndpointUrl/api/2.0/crash_reporting/app_debug_file",
                "-H", "X-API-KEY: $shakeApiKey", "-H", "X-OS: Android", "-H", "X-PLATFORM: Android",
                "-H", "X-APP-ID: ${variantAppId.get()}",
                "-F", "app_version_code=$versionCode", "-F", "app_version_name=$versionName",
                "-F", "file=@${mappingFile.absolutePath}"
            )
        }

        doLast {
            val status = uploadStatus.toString().trim()
            if (status == "200") {
                logger.lifecycle("SHAKE_SCRIPT: mapping file uploaded successfully.")
            } else {
                val message = "SHAKE_SCRIPT: err: mapping file not uploaded. Status code is ${status.ifEmpty { "unknown" }}"
                if (shakeFailBuildOnError) throw GradleException(message)
                logger.warn(message)
            }
        }
    }

    // package covers installing from the IDE, assemble and bundle cover the command line.
    tasks.matching {
        it.name == "assemble$taskSuffix" || it.name == "package$taskSuffix" || it.name == "bundle$taskSuffix"
    }.configureEach {
        finalizedBy(upload)
    }
}
```

Then add this line at the end of your _build.gradle.kts_:

```kotlin title="app/build.gradle.kts"
// highlight-next-line
apply(from = "upload_mapper_task.gradle.kts")
```

</TabItem>

</Tabs>

After every build of a variant with **minifyEnabled** set to _true_, the task uploads the mapping file of that build with its
application id and version, so it also works with flavors. Variants without minification, usually debug, get no upload task,
so an old _mapping.txt_ left in the build directory is never uploaded.
The upload uses `curl`, which comes with macOS, Linux and Windows 10 and newer.

Set your api key from [your app settings](https://app.shakebugs.com/administration/apps) as the `SHAKE_API_KEY_ANDROID` environment variable
(for example as a secret of your CI), so you don't commit it. You can also replace `app-api-key` in the script file.
Without a key the task does nothing.

If your mapping files are not uploaded, search the build log for the **"SHAKE_SCRIPT"** keyword to see what went wrong. A failed upload does not fail your build. To fail the build instead, set `SHAKE_FAIL_BUILD_ON_ERROR=1`.
