import type { ErrorProps } from "../../model/Props";

export default function Error({ fetchUser }: ErrorProps) {
  return (
    <section className="flex flex-col min-h-screen items-center justify-center px-4 text-center">
      <div>
        <h2 className="font-bold">
          Maaf, sepertinya terjadi error, silahkan refresh browser atau tekan
          tombol retry dibawah
        </h2>
        <button
          className="bg-[#222222] p-2 rounded-md text-white text-sm font-bold cursor-pointer min-w-24 mt-3"
          onClick={fetchUser}
        >
          Retry
        </button>
      </div>
    </section>
  );
}
