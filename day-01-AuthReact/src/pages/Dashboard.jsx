import React from "react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 pt-24 pb-8  sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ================= HEADER ================= */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Welcome back 👋</p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Good to see you, Jeet!
            </h1>

            <p className="mt-2 text-gray-500">
              Keep learning and stay consistent with your goals.
            </p>
          </div>
        </div>

        {/* ================= STAT CARDS ================= */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Courses */}
          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Courses Completed
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                📚
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">12</h2>

            <p className="mt-2 text-sm text-green-600">↑ 2 this month</p>
          </div>

          {/* Learning Hours */}
          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Learning Hours
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                ⏱
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">48h</h2>

            <p className="mt-2 text-sm text-purple-600">8 hours this week</p>
          </div>

          {/* Average Score */}
          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Average Score</p>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
                ✓
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">87%</h2>

            <p className="mt-2 text-sm text-green-600">↑ 5% from last month</p>
          </div>

          {/* Streak */}
          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Current Streak
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                🔥
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">14 Days</h2>

            <p className="mt-2 text-sm text-orange-600">Keep it going!</p>
          </div>
        </div>

        {/* ================= MAIN SECTION ================= */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* ================= COURSE PROGRESS ================= */}
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Course Progress
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Continue where you left off.
                </p>
              </div>

              <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
                View All
              </button>
            </div>

            {/* React */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    React Development
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    18 of 20 lessons completed
                  </p>
                </div>

                <span className="font-semibold text-blue-600">90%</span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-[90%] rounded-full bg-blue-600"></div>
              </div>
            </div>

            {/* Java */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Java Programming
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    15 of 20 lessons completed
                  </p>
                </div>

                <span className="font-semibold text-purple-600">75%</span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-[75%] rounded-full bg-purple-600"></div>
              </div>
            </div>

            {/* DSA */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Data Structures & Algorithms
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    17 of 25 lessons completed
                  </p>
                </div>

                <span className="font-semibold text-green-600">68%</span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-[68%] rounded-full bg-green-600"></div>
              </div>
            </div>

            {/* Backend */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Backend Development
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    16 of 20 lessons completed
                  </p>
                </div>

                <span className="font-semibold text-orange-600">80%</span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-[80%] rounded-full bg-orange-500"></div>
              </div>
            </div>
          </div>

          {/* ================= OVERALL PERFORMANCE ================= */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">
              Overall Performance
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your current learning performance
            </p>

            {/* Circle */}
            <div className="mt-8 flex justify-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[14px] border-blue-100">
                <div className="absolute inset-0 rounded-full border-[14px] border-transparent border-t-blue-600 border-r-blue-600 rotate-45"></div>

                <div className="text-center">
                  <p className="text-4xl font-bold text-gray-900">87%</p>

                  <p className="mt-1 text-sm text-gray-500">Overall Score</p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Assignments</span>

                <span className="font-semibold text-gray-900">24 / 28</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Quizzes</span>

                <span className="font-semibold text-gray-900">18 / 20</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Projects</span>

                <span className="font-semibold text-gray-900">6 / 8</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Weekly Activity */}
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Weekly Activity
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your learning activity this week
                </p>
              </div>

              <span className="text-sm font-medium text-blue-600">
                8.5 hours
              </span>
            </div>

            <div className="mt-8 flex h-48 items-end justify-between gap-3">
              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[35%] w-full rounded-t-md bg-blue-200"></div>
                <span className="text-xs text-gray-500">Mon</span>
              </div>

              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[55%] w-full rounded-t-md bg-blue-300"></div>
                <span className="text-xs text-gray-500">Tue</span>
              </div>

              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[75%] w-full rounded-t-md bg-blue-500"></div>
                <span className="text-xs text-gray-500">Wed</span>
              </div>

              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[45%] w-full rounded-t-md bg-blue-300"></div>
                <span className="text-xs text-gray-500">Thu</span>
              </div>

              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[90%] w-full rounded-t-md bg-blue-600"></div>
                <span className="text-xs text-gray-500">Fri</span>
              </div>

              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[65%] w-full rounded-t-md bg-blue-400"></div>
                <span className="text-xs text-gray-500">Sat</span>
              </div>

              <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="h-[30%] w-full rounded-t-md bg-blue-200"></div>
                <span className="text-xs text-gray-500">Sun</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>

            <p className="mt-1 text-sm text-gray-500">Your latest activities</p>

            <div className="mt-6 space-y-6">
              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✓
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Completed React Hooks
                  </p>

                  <p className="mt-1 text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  📝
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Completed DSA Quiz
                  </p>

                  <p className="mt-1 text-xs text-gray-500">Yesterday</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                  🚀
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Started Node.js Course
                  </p>

                  <p className="mt-1 text-xs text-gray-500">2 days ago</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  🔥
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    14 day learning streak
                  </p>

                  <p className="mt-1 text-xs text-gray-500">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MOTIVATION CARD ================= */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-100">Keep Going!</p>

              <h2 className="mt-2 text-2xl font-bold">
                You're making great progress.
              </h2>

              <p className="mt-2 max-w-xl text-sm text-blue-100">
                You're only 13% away from completing your overall learning goal.
                Stay consistent and keep building your skills.
              </p>
            </div>

            <button className="w-fit rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-gray-100">
              Continue Learning
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
