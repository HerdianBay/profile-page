import type { ProfileProps } from "../../model/Props";
import { formatDate, formatGender } from "../../utils/Helper";

export default function ProfileCard({
  user,
  loading,
  fetchUser,
  sendEmail,
  makeACall,
}: ProfileProps) {
  return (
    <>
      {loading ? (
        <section className="flex flex-col min-h-screen items-center justify-center px-4">
          <div className="m-4 px-8 py-10 bg-[#ffffff80] w-full rounded-xl shadow-lg relative md:flex md:max-w-[500px] md:gap-6 md:items-center">
            <div className="skeleton w-22 h-22 rounded-full md:w-32 md:h-32"></div>
            <div className="mt-6 md:mt-0 md:flex-1">
              <div className="mb-4">
                <div className="skeleton h-7"></div>
                <div className="skeleton h-4 mt-1"></div>
              </div>
              <div className="flex gap-12 mb-4">
                <div className="skeleton h-10 w-14"></div>
                <div className="skeleton h-10 w-14"></div>
                <div className="skeleton h-10 w-14"></div>
              </div>
              <div className="flex gap-2">
                <div className="skeleton min-w-24 h-9"></div>
                <div className="skeleton min-w-24 h-9"></div>
              </div>
            </div>
          </div>
          <div className="skeleton mt-3 min-w-24 h-9"></div>
        </section>
      ) : (
        <section className="flex flex-col min-h-screen items-center justify-center px-4">
          <div className="px-8 py-10 bg-[#ffffff80] w-full rounded-xl shadow-lg relative overflow-hidden md:flex md:max-w-[500px] md:gap-6 md:items-center">
            <div className="absolute w-60 h-60 bg-[#4172f5aa] -top-28 -right-32 rounded-full shadow-[0rem_8rem_0_-3rem_#ffffff] md:-top-40 md:shadow-[0rem_8rem_0_-3.5rem_#ffffff]"></div>
            <figure>
              <img
                src={user?.picture.large}
                alt="User Picture"
                className="rounded-full border-white border-[5px]"
              />
            </figure>
            <div className="mt-6 md:mt-0 z-50 md:flex-1">
              <div className="mb-4">
                <h2 className="text-xl font-bold">
                  {`${user?.name.title} ${user?.name.first} ${user?.name.last}`}
                </h2>
                <p className="text-xs">{`${user?.location.city}${","} ${
                  user?.location.state
                } `}</p>
              </div>
              <div className="flex gap-12 mb-4">
                <div>
                  <p className="text-[16px] font-bold">{user?.dob.age}</p>
                  <h4 className="text-xs font-bold">Age</h4>
                </div>
                <div>
                  <p className="text-[16px] font-bold">
                    {formatGender(user?.gender)}
                  </p>
                  <h4 className="text-xs font-bold">Gender</h4>
                </div>
                <div>
                  <p className="text-[16px] font-bold">
                    {formatDate(user?.dob.date)}
                  </p>
                  <h4 className="text-xs font-bold">Birthday</h4>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="bg-[#222222] p-2 rounded-md text-white text-sm font-bold cursor-pointer min-w-24"
                  onClick={sendEmail}
                >
                  Email
                </button>
                <button
                  className="p-2 rounded-md text-[#222222] text-sm font-bold cursor-pointer min-w-24 border"
                  onClick={makeACall}
                >
                  Call
                </button>
              </div>
            </div>
          </div>
          <button
            className="bg-[#ffffff80] p-2 rounded-md text-[#222222] text-sm font-bold cursor-pointer min-w-24 border mt-3"
            onClick={fetchUser}
            disabled={loading}
          >
            Get Another User
          </button>
        </section>
      )}
    </>
  );
}
