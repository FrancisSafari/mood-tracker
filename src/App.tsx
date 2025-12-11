import { useState, useEffect } from 'react';
import MoodButton from './MoodButton';



function App() {
  const [mood, setMood] = useState('');
  const [counter, setCounter] = useState(0);
  const [moodHistory, setMoodHistory] = useState([]);
  const total = moodHistory.length;


  // Remember saved mood
  useEffect(() => {
    const savedMood = localStorage.getItem('lastMood');
    if(savedMood) {
      setMood(savedMood);
    }
  }, []);

  // Save mood whenever it changes
  useEffect(() => {
    if (mood) {
      localStorage.setItem('lastMood', mood);
    }
  }, [mood]);
  

  useEffect(()=>{
    const savedHistory = localStorage.getItem('moodHistory');
    if (savedHistory) {
      setMoodHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(()=>{
    localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
  }, [moodHistory])


  const moodChange = (newMood: string) => {
    const entry = {
      mood: newMood,
      timestamp: new Date().toISOString()
    };

    setMoodHistory([...moodHistory, entry]);
    setMood(newMood);
    setCounter(counter+1);
  };


  const counts = moodHistory.reduce((result, entry) => {
    if (result[entry.mood]){
      result[entry.mood] = result[entry.mood] + 1;
    }
    else {
      result[entry.mood] = 1;
    }

    return result;

  }, {});

  console.log(counts);

// This fucntion saves a timestamp for when someone clicks on a mood
  function formatTimeAgo(timestamp: string): sting {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime())/100);

    if (diffInSeconds < 60){
      return 'just now';
    } else if (diffInSeconds < 3600){
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour ${hours > 1 ? 's' : ''} ago`;
    } else {
      return past.toLocaleDateString() + ' ' + past.toLocaleDateString();
    }
  }


  const moods = [
    { id: 1, name: 'excited', label: 'Feel Excited', color: 'yellow' },
    { id: 2, name: 'grumpy', label: 'Feel Grumpy', color: 'green' },
    { id: 3, name: 'sad', label: 'Feel Sad', color: 'purple' },
    { id: 4, name: 'bored', label: 'Feel Bored', color: 'red' },
  ]

  const moodcounts = [counts]
  

  let message;
  if (mood === 'excited') {
    message = <p> Go for a run</p>;
  } else if (mood === 'sad') {
    message = <p> It's okay, Call a friend</p>
  }else if (mood === 'grumpy') {
    message = <p> Watch a standup</p>
  }else if (mood ==='bored'){
    message =<p>Watch a movie</p>
  }else {
    message = <p>How are you feeling?</p>
  }

  return(
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Mood tracker</h1>
      <p>current mood: {mood}</p>
      <p>mood changes: {counter}</p>
      

      {moods.map((moodItem) => (
        <MoodButton
        key ={moodItem.id}
        mood = {moodItem.name}
        label = {moodItem.label}
        color={moodItem.color}
        onMoodChange={moodChange}
        />
      ))}

      <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Recent Moods:</h2>
      {moodHistory.slice(-5).reverse().map((entry, index) => (
      <p key={index} className="mb-2">
      {entry.mood} - {formatTimeAgo(entry.timestamp)}
      </p>
      ))}
      </div>
      <p>
        Mood Statistics: {total}
        {moodcounts.map()}

      </p>
  
      {message}

    </div>
  );
}

export default App;