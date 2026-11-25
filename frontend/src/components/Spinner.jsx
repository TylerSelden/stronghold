import "ldrs/ring";

export default function Spinner() {
	return (
		<div className="flex justify-center items-center min-h-screen p-5">
			<l-ring size="100" color="#34d399" />
		</div>
	);
}
