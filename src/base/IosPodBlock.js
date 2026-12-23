import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {fetchVersion} from '@site/src/utils/Api';

// CocoaPods Trunk is read-only, so Shake iOS releases are installed from the GitHub tag.
class IosPodBlock extends React.Component {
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
        const {useFrameworks} = this.props;
        const lines = [];
        if (useFrameworks) {
            lines.push('use_frameworks!');
        }
        lines.push(`pod 'Shake', :git => 'https://github.com/shakebugs/shake-ios.git', :tag => '${this.state.version}'`);

        return (
            <div>
                <CodeBlock
                    metastring={`{1-${lines.length}} title="Podfile"`}
                    className={'ruby'}
                    children={lines.join('\n')}/>
            </div>
        );
    }
}

export default IosPodBlock;
