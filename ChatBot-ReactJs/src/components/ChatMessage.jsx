import Chatbot from "./chatbot";
import ChartMessage  from "./ChartMessage";
import ReactMarkdown from 'react-markdown';
const ChatMessage = ({chat}) => {
    return (
        <div className={`message ${chat.role === "model" ? 'bot' : 'user'}-message`}>
            {chat.role === "model" && <Chatbot />}
            {/* <div className="message-text">
                <ReactMarkdown>{chat.text}</ReactMarkdown>
            </div> */}
            {chat.text && <p className="message-text">{chat.text}</p>}
            {chat.chart && <ChartMessage chartData={chat.chart} />}         
        </div>
    );
};
export default ChatMessage;