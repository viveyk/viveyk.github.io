import { useState } from 'preact/hooks';

export default function Greeting({messages}) {
  const secondMessages = ['Thank you for visiting', 'Thanks for visiting', 'Nice seeing you here']

  function handleClick() {
    setGreeting(m => messages[(Math.floor(Math.random() * messages.length))]);
    setSecondMessage(m => secondMessages[(Math.floor(Math.random() * secondMessages.length))])
  }

  const [greeting, setGreeting] = useState(messages[0])
  const [secondMessage, setSecondMessage] = useState(secondMessages[0])
  // The stying for this component is in global css
  return (
    <div>
      <h3>{greeting}! {secondMessage}!</h3>
      <button className={'greet'} onClick={handleClick}>
        New Greeting
      </button>
    </div>
  );
}