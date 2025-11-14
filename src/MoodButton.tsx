type MoodButtonProp = {
    mood: string;
    label: string;
    color: string;
    onMoodChange: (mood: string) => void;
};

function MoodButton({ mood, label, color, onMoodChange}: MoodButtonProp){
    return(
        <button
        onClick={() => onMoodChange(mood)}
        className= {`bg-blue-500 text-white px-6 py-3 rounded-lg m-2 hover:bg-${color}-600`}
        >
            {label}
        </button>
    );
}

export default MoodButton;