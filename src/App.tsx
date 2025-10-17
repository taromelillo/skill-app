import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function App({ children }: Props) {
  return (
    <>
      <p>NavBar</p>
      {children}
      <p>Footer</p>
    </>
  );
}

export default App;
