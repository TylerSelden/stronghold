import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./app.css";

import Spinner from "./components/Spinner";

const Home = lazy(() => import("./routes/home.jsx"));

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<BrowserRouter>
			<Suspense fallback={<Spinner />}>
				<Routes>
					<Route path="/*" element={<Home />} />
				</Routes>
			</Suspense>
		</BrowserRouter>
	</StrictMode>
);
