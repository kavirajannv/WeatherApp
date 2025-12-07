export default function ErrorMessage({ error }) {
  return (
    <div className="bg-red-500/20 backdrop-blur-lg border border-red-300/30 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white text-center">
      <p className="text-sm sm:text-base md:text-lg">{error}</p>
    </div>
  );
}