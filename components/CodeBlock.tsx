
import React from 'react';

interface CodeBlockProps {
    code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
    return (
        <pre className="bg-gray-800 text-gray-200 rounded-lg p-4 my-4 overflow-x-auto text-sm">
            <code className="font-mono">
                {code}
            </code>
        </pre>
    );
};

export default CodeBlock;
