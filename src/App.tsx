import { useState } from "react";
import Search from "./components/search/Search";
import Content from "./layouts/content/Content";
import Header from "./layouts/header/Header";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <Header>
        <Search setSearchText={setSearchQuery} />
      </Header>
      <Content searchText={searchQuery} />
    </>
  );
}

export default App;
