import { useState } from "react";
import ChatSimulator from "./showChat"

function LiveChat() {
	const [showChat, setShowChat] = useState(true);

    const handleToggle = () => {
    setShowChat((prev) => !prev);
};

	return(
		<div>
            <h2>Exercise 1: Live Chat Simulator</h2>
            <div style={{ padding: "20px" }}>
        <button onClick={handleToggle}>
            {showChat ? "Stop Chat (Unmount)" : "Start Chat (Mount)"}
        </button>

        <hr />

        {showChat && <ChatSimulator />}
        </div>
	</div>
	)
}

export default LiveChat;