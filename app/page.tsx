import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen w-full gap-4">
      <div>
        <Link
          href={"/countDownTimer"}
          className="border border-gray-400 px-4 py-2 rounded-lg"
        >
          count Down Timer
        </Link>
      </div>
      <div>
        <Link
          href={"/fileExplorer"}
          className="border border-gray-400 px-4 py-2 rounded-lg"
        >
          file Explorer
        </Link>
      </div>
    </div>
  );
}
