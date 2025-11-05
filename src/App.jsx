import { useContext } from "react";
import { Forma } from "./components/forma";
import { AppContextWrapper } from "./context/app-context/app-context";
import { Card } from "./components/card";

function App() {
  const { data } = useContext(AppContextWrapper);
  return (
    <div className="container">
      <Forma />
      {data?.userList?.map((item) => (
        <Card key={item.id} username={item.username} id={item.id} />
      ))}
    </div>
  );
}

export default App;
