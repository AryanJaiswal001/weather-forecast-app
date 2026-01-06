"use-client";

export default function Skeleton(){
  return(
    <div className="mt-6 animate-pulse rounded-xl border border-gray-700 bg-gray-900 p-6">
      <div className="h-6 w-1/3 rounded bg-gray-700"></div>

      <div className="mt-4 h-10 w-1/4 rounded bg-gray-700"></div>

      <div className="mt-2 h-4 w-1/2 rounded bg-gray-700"></div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="h-4 w-full rounded bg-gray-700"></div>
        <div className="h-4 w-full rounded bg-gray-700"></div>
      </div>
    </div>
  )
}