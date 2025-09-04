import { useEffect } from "react";

function Greeting(props) {
  return <p>오늘의 인사: {props.message}</p>;
}

function Props() {
const [state, setState] = useState(initialValue);

  return (
    <div>
      <Greeting message="좋은 아침입니다! " />
      <Greeting message="좋은 점심 되세요! " />
      <Greeting message="좋은 저녁 보내세요! " />
    </div>
  );
}

function Greeting() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  return (
    <div>
      {isLoggedIn ? <h2>다시 오셨군요! </h2> : <h2>로그인이 필요합니다. </h2>}
    </div>
  );
}


function Welcome() {
  useEffect(() => {
    console.log("컴포넌트가 마운트되었습니다.");
  }, []); // 빈 배열 → 한 번만 실행
  return <h2>환영합니다!</h2>;
}

function Notification({ hasMessage }) {


function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`카운트가 변경됨: ${count}`);
  }, [count]); // count 값이 바뀔 때마다 실행

  return (
    <div>
      <p>카운트: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

function Timer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => setTime((t) => t + 1), 1000);
    
    return () => {
      clearInterval(intervalId); // 컴포넌트가 사라질 때 실행
      console.log("타이머가 정리(cleanup)되었습니다.");
    };
  }, []);

  return <p>시간: {time}초</p>;
}

useEffect(() => {
  // 실행할 코드
  return () => {
    // cleanup 함수 (옵션) → 언마운트될 때 실행
  };
}, [의존성배열]);


  return (
    <div>
      <h2>알림창</h2>
      {hasMessage && <p>읽지 않은 메시지가 있습니다.</p>}
    </div>
  );
}

function NameInput() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        value={name} // state와 연결
        onChange={(e) => setName(e.target.value)} // 입력값 변경 시 state 업데이트
      />
      <p>입력한 이름: {name}</p>
    </div>
  );
}