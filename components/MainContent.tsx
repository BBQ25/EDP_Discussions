import React, { useState, useCallback } from 'react';
import CodeBlock from './CodeBlock';
import {
    CheckCircleFillIcon, ChatLeftDotsFillIcon, FileCodeFillIcon, CursorFillIcon, Link45degIcon,
    ExclamationTriangleFillIcon, PencilSquareIcon, CardChecklistIcon, HandIndexThumbIcon,
    TextareaTIcon, MenuButtonWideIcon, Check2SquareIcon, PlayCircleFillIcon, XCircleIcon,
    FileCodeIcon, ArrowRightIcon, GearWideConnectedIcon, FiletypeJsIcon, ArrowLeftRightIcon,
    LightningFillIcon, FileEarmarkBinaryIcon, SearchIcon, PatchPlusFillIcon, DisplayIcon, LightbulbIcon
} from './icons';

const Section: React.FC<{ id: string; title: string; icon: React.ReactNode; children: React.ReactNode; }> = ({ id, title, icon, children }) => (
    <section id={id} className="pt-16 -mt-14 mb-8">
        <h2 className="text-3xl font-bold text-gray-800 flex items-center mb-6">
            {icon}
            <span className="ml-3">{title}</span>
        </h2>
        {children}
        <hr className="my-10 border-gray-300" />
    </section>
);

const Article: React.FC<{ id: string; title: string; icon: React.ReactNode; children: React.ReactNode; level?: 'h3' | 'h4' }> = ({ id, title, icon, children, level = 'h3' }) => {
    const Heading = level;
    return (
        <article id={id} className="pt-4">
            <Heading className="text-2xl font-bold text-gray-700 flex items-center mb-4">
                {icon}
                <span className="ml-2">{title}</span>
            </Heading>
            <div className="space-y-4 text-gray-600 leading-relaxed">
                {children}
            </div>
        </article>
    );
};

const InteractiveDemo: React.FC<{ title: string; icon: React.ReactNode; description: string; code: string; children: React.ReactNode; }> = ({ title, icon, description, code, children }) => (
    <div className="mt-8">
        <h5 className="text-xl font-bold text-gray-700 flex items-center">
            {icon}
            <span className="ml-2">{title}</span>
        </h5>
        <p className="mt-2 text-gray-600">{description}</p>
        <div className="card mt-4 border rounded-lg shadow-sm bg-white">
            <div className="card-header font-bold text-gray-700 p-3 bg-gray-50 border-b flex items-center">
                <PlayCircleFillIcon className="w-5 h-5 mr-2 text-blue-500" />
                Try This
            </div>
            <div className="card-body p-4">
                {children}
            </div>
        </div>
        <p className="font-bold mt-4 text-gray-800">Code:</p>
        <CodeBlock code={code} />
    </div>
);


const MainContent: React.FC = () => {
    const [name, setName] = useState('');
    const [selectedOption, setSelectedOption] = useState('');
    const [isTermsChecked, setIsTermsChecked] = useState(false);

    const handleButtonClick = useCallback(() => {
        alert('Hello, Event-Driven World!');
    }, []);

    const handleClearName = useCallback(() => {
        setName('');
        document.getElementById('nameInput')?.focus();
    }, []);

    return (
        <div>
            <Section id="learning-objectives" title="I. Learning Objectives" icon={<CheckCircleFillIcon className="w-8 h-8 text-blue-600" />}>
                <p>At the end of this module, students will be able to:</p>
                <ul className="list-disc list-inside space-y-2 mt-4 text-gray-600">
                    <li>Explain the role of HTML elements in structuring a web page.</li>
                    <li>Describe the relationship between server-side PHP and client-side JavaScript.</li>
                    <li>Demonstrate the use of common elements like <code>&lt;button&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;select&gt;</code>, and <code>&lt;form&gt;</code>.</li>
                    <li>Apply CSS layout techniques like Flexbox and Grid to organize elements.</li>
                    <li>Identify and manipulate DOM properties, methods, and events to improve application interactivity.</li>
                    <li>Capture and handle user input through keyboard and mouse events using JavaScript.</li>
                    <li>Implement robust error handling and validation strategies in client-side scripts.</li>
                </ul>
            </Section>

            <Section id="discussion" title="II. Discussion" icon={<ChatLeftDotsFillIcon className="w-8 h-8 text-blue-600" />}>
                <Article id="gui-components" title="A. Core HTML Elements & The DOM" icon={<FileCodeFillIcon className="w-6 h-6 text-gray-500" />}>
                    <Article id="php-js-relationship" title="1. The Server (PHP) and Client (JavaScript) Relationship" icon={<></>} level="h4">
                        <p>In a typical PHP and JavaScript application, the roles are clearly divided between the <strong>server</strong> and the <strong>client</strong> (the user's browser).</p>
                        <ol className="list-decimal list-inside space-y-2 mt-4">
                            <li><strong>Request:</strong> The user's browser requests a webpage from a URL.</li>
                            <li><strong>Server-Side Processing (PHP):</strong> Your PHP code runs on the web server. It can fetch data from a database, process logic, and dynamically build an HTML document as a string.</li>
                            <li><strong>Response:</strong> The server sends the fully-formed HTML document back to the browser.</li>
                            <li><strong>Client-Side Rendering:</strong> The browser receives the HTML and parses it to build the live <strong>Document Object Model (DOM)</strong>.</li>
                            <li><strong>Interactivity (JavaScript):</strong> Your JavaScript code then runs in the browser. It can now manipulate the DOM to handle user actions like clicks and input, making the page interactive without needing to contact the server again.</li>
                        </ol>
                        <p>In short: PHP builds the initial structure and content, and JavaScript brings that structure to life.</p>
                        <CodeBlock code={`<!-- PHP generates this part on the server -->
<h1><?php echo $page_title; ?></h1>

<!-- When it arrives in the browser, JavaScript can interact with it -->
<script>
  // This h1 was created by PHP, but JavaScript can now change it.
  document.querySelector('h1').textContent = 'New Title Set by JavaScript!';
</script>`} />
                    </Article>
                    <hr className="my-6 border-gray-200" />
                    <Article id="deeper-dive-dom" title="2. Deeper Dive into the DOM" icon={<></>} level="h4">
                        <h5 className="text-xl font-bold mt-4">2.1 What is the DOM?</h5>
                        <p>The DOM is a live, tree-like blueprint of the HTML document. It is the essential bridge that allows JavaScript to find, change, add, and delete elements on a webpage.</p>
                         <div className="card my-4 border rounded-lg shadow-sm">
                            <div className="card-header text-center font-bold p-3 bg-gray-50 border-b">Figure: The DOM as a Bridge</div>
                            <div className="card-body p-6">
                                <div className="flex items-center justify-center text-center space-x-4">
                                    <div className="flex flex-col items-center w-1/4">
                                        <FileCodeIcon className="w-12 h-12 text-gray-700"/>
                                        <h6 className="mt-2 font-semibold">1. HTML Document</h6>
                                        <p className="text-sm text-gray-500">A static text file, often created by PHP.</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <ArrowRightIcon className="w-8 h-8 text-gray-400"/>
                                        <div className="text-sm text-gray-500">Browser Parses</div>
                                    </div>
                                    <div className="flex flex-col items-center w-1/4 p-3 bg-blue-50 rounded-lg">
                                        <GearWideConnectedIcon className="w-12 h-12 text-blue-600"/>
                                        <h6 className="mt-2 font-semibold">2. The DOM</h6>
                                        <p className="text-sm text-gray-500">A live, structured object model in memory.</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <ArrowLeftRightIcon className="w-8 h-8 text-gray-400"/>
                                        <div className="text-sm text-gray-500">Manipulation</div>
                                    </div>
                                    <div className="flex flex-col items-center w-1/4">
                                        <FiletypeJsIcon className="w-12 h-12 text-yellow-500"/>
                                        <h6 className="mt-2 font-semibold">3. JavaScript</h6>
                                        <p className="text-sm text-gray-500">The language that interacts with the DOM.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <h5 className="text-xl font-bold mt-6">2.4 Common Pitfalls & The Virtual DOM</h5>
                        <p>To solve the performance issues of direct DOM manipulation, many modern JavaScript libraries and frameworks use a concept called the <strong>Virtual DOM (VDOM)</strong>.</p>
                        <div className="alert mt-4 p-4 border-l-4 border-blue-500 bg-blue-50 text-blue-800">
                            <h6 className="font-bold flex items-center"><LightbulbIcon className="w-5 h-5 mr-2"/>The Virtual DOM Workflow</h6>
                            <p>The VDOM is a lightweight copy of the real DOM. When state changes, a new VDOM is created and compared to the old one. The differences are then applied to the real DOM in one single, optimized batch.</p>
                             <div className="card mt-3 bg-white border rounded-md">
                                <div className="card-body p-4 text-center">
                                    <div className="flex items-center justify-around text-xs sm:text-sm">
                                        <div className="flex flex-col items-center"><LightningFillIcon className="w-8 h-8 text-yellow-500"/><strong className="mt-1">1. State Change</strong></div>
                                        <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden sm:block"/>
                                        <div className="flex flex-col items-center"><FileEarmarkBinaryIcon className="w-8 h-8 text-cyan-500"/><strong className="mt-1">2. New VDOM</strong></div>
                                        <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden sm:block"/>
                                        <div className="flex flex-col items-center"><SearchIcon className="w-8 h-8 text-red-500"/><strong className="mt-1">3. Diffing</strong></div>
                                        <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden sm:block"/>
                                        <div className="flex flex-col items-center"><PatchPlusFillIcon className="w-8 h-8 text-green-500"/><strong className="mt-1">4. Batch Update</strong></div>
                                        <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden sm:block"/>
                                        <div className="flex flex-col items-center"><DisplayIcon className="w-8 h-8 text-blue-500"/><strong className="mt-1">5. Real DOM</strong></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Article>

                    <hr className="my-6 border-gray-200" />
                    <Article id="common-elements" title="3. Common HTML Elements for User Interaction" icon={<></>} level="h4">
                        <p>Interactive web applications are built using form elements. Some of the most frequently used are:</p>
                        
                        <InteractiveDemo
                            title="Button"
                            icon={<HandIndexThumbIcon className="w-5 h-5" />}
                            description="The <button> element is used to trigger an action when clicked."
                            code={`const myButton = document.getElementById('myButton');
myButton.addEventListener('click', function() {
  alert('Hello, Event-Driven World!');
});`}
                        >
                            <button onClick={handleButtonClick} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors">
                                Click Me
                            </button>
                        </InteractiveDemo>

                        <InteractiveDemo
                            title="Text Input"
                            icon={<TextareaTIcon className="w-5 h-5" />}
                            description="The <input type='text'> element accepts alphanumeric input from the user."
                            code={`const nameInput = document.getElementById('nameInput');
const nameDisplay = document.getElementById('nameDisplay');
nameInput.addEventListener('input', function(event) {
    nameDisplay.textContent = event.target.value || 'guest';
});`}
                        >
                           <p className="mt-2 text-lg">Welcome, <span className="font-bold text-blue-600">{name || 'guest'}</span>!</p>
                            <div className="relative mt-2">
                                <input 
                                    type="text" 
                                    id="nameInput"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Type your name" 
                                    maxLength={50}
                                />
                                {name && (
                                <button onClick={handleClearName} className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600">
                                    <XCircleIcon className="w-5 h-5"/>
                                </button>
                                )}
                            </div>
                            <small className="block text-right text-gray-500 mt-1">{name.length}/50</small>
                        </InteractiveDemo>

                         <InteractiveDemo
                            title="Select (Dropdown)"
                            icon={<MenuButtonWideIcon className="w-5 h-5" />}
                            description="The <select> element displays a drop-down list of <option> elements."
                            code={`const optionsSelect = document.getElementById('optionsSelect');
optionsSelect.addEventListener('change', function(event) {
  if(event.target.value) {
    alert('You selected: ' + event.target.value);
  }
});`}
                        >
                            <select 
                                value={selectedOption}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setSelectedOption(val);
                                    if(val) alert(`You selected: ${val}`);
                                }}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">--Choose an option--</option>
                                <option value="Option 1">Option 1</option>
                                <option value="Option 2">Option 2</option>
                            </select>
                        </InteractiveDemo>
                        
                        <InteractiveDemo
                            title="Checkbox"
                            icon={<Check2SquareIcon className="w-5 h-5" />}
                            description="The <input type='checkbox'> represents a binary choice (checked/unchecked)."
                            code={`const termsCheckbox = document.getElementById('termsCheckbox');
const submitButton = document.getElementById('submitButton');
termsCheckbox.addEventListener('change', function(event) {
  submitButton.disabled = !event.target.checked;
});`}
                        >
                            <div className="flex items-center">
                                <input 
                                    type="checkbox"
                                    id="termsCheckbox"
                                    checked={isTermsChecked}
                                    onChange={(e) => setIsTermsChecked(e.target.checked)}
                                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="termsCheckbox" className="ml-2 block text-sm text-gray-900">
                                    I agree to the terms.
                                </label>
                            </div>
                            <button 
                                disabled={!isTermsChecked}
                                className="mt-3 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed enabled:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                            >
                                Submit
                            </button>
                        </InteractiveDemo>

                    </Article>
                </Article>
                
                {/* FIX: Add placeholder content to Article components to satisfy the 'children' prop requirement. */}
                <Article id="user-input" title="B. User Input & Events" icon={<CursorFillIcon className="w-6 h-6 text-gray-500" />}>
                    <div className="p-4 bg-gray-100 rounded-lg text-gray-500">
                        <em>(Content for this section will be added here.)</em>
                    </div>
                </Article>
                <Article id="data-binding" title="C. Data Binding" icon={<Link45degIcon className="w-6 h-6 text-gray-500" />}>
                    <div className="p-4 bg-gray-100 rounded-lg text-gray-500">
                        <em>(Content for this section will be added here.)</em>
                    </div>
                </Article>
                <Article id="error-handling" title="D. Error Handling" icon={<ExclamationTriangleFillIcon className="w-6 h-6 text-gray-500" />}>
                    <div className="p-4 bg-gray-100 rounded-lg text-gray-500">
                        <em>(Content for this section will be added here.)</em>
                    </div>
                </Article>
            </Section>

            <Section id="activities" title="III. Activities" icon={<PencilSquareIcon className="w-8 h-8 text-blue-600" />} >
                <div className="p-4 bg-gray-100 rounded-lg text-gray-500">
                    <em>(Detailed step-by-step exercises will be added here.)</em>
                </div>
            </Section>

            <Section id="assessment" title="IV. Assessment" icon={<CardChecklistIcon className="w-8 h-8 text-blue-600" />} >
                 <div className="p-4 bg-gray-100 rounded-lg text-gray-500">
                    <em>(Quiz, practical tasks, and case study analysis will be added here.)</em>
                </div>
            </Section>

        </div>
    );
};

export default MainContent;