import { createRoot } from "react-dom/client";
import Counter from "./Counter";

const rootDiv = document.getElementById("main");

createRoot(rootDiv).render(<Counter></Counter>);
