import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {fetchVersion} from '@site/src/utils/Api';

// Package.swift dependency on the latest Shake iOS release.
class IosSpmBlock extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            version: ''
        };
    }

    componentDidMount() {
        fetchVersion("iOS", "iOS").then(version => {
            this.setState({
                version
            })
        });
    }

    render() {
        const lines = [
            'dependencies: [',
            `    .package(url: "https://github.com/shakebugs/shake-ios", from: "${this.state.version}")`,
            '],',
            'targets: [',
            '    .target(',
            '        name: "YourTarget",',
            '        dependencies: [',
            '            .product(name: "Shake", package: "shake-ios")',
            '        ]',
            '    )',
            ']',
        ];

        return (
            <div>
                <CodeBlock
                    metastring={'{2,8} title="Package.swift"'}
                    className={'swift'}
                    children={lines.join('\n')}/>
            </div>
        );
    }
}

export default IosSpmBlock;
