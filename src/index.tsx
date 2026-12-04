import { Provider } from "react-redux";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App";
import {store} from './store/store'

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element #root not found");

const root = createRoot(rootElement);
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
