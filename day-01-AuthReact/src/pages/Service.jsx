import React from "react";

const Service = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Performance Dashboard
          </h1>

          <p className="mt-2 text-gray-500">
            Track your learning progress and overall performance.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Courses */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Courses Completed
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">12</h2>

            <p className="mt-2 text-sm text-green-600">+2 this month</p>
          </div>

          {/* Score */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Average Score</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">87%</h2>

            <p className="mt-2 text-sm text-green-600">+5% from last month</p>
          </div>

          {/* Learning Hours */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Learning Hours</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">48h</h2>

            <p className="mt-2 text-sm text-blue-600">8h this week</p>
          </div>

          {/* Streak */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Current Streak</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">14 Days</h2>

            <p className="mt-2 text-sm text-orange-500">Keep going!</p>
          </div>
        </div>

        {/* Main Dashboard */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Overall Progress */}
          <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Overall Progress
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Your progress across all courses
                </p>
              </div>

              <span className="text-2xl font-bold text-blue-600">78%</span>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-gray-200">
              <div className="h-full w-[78%] rounded-full bg-blue-600"></div>
            </div>

            <div className="mt-6 space-y-5">
              {/* React */}
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">React</span>

                  <span className="text-gray-500">90%</span>
                </div>

                <div className="h-2 rounded-full bg-gray-200">
                  <div className="h-2 w-[90%] rounded-full bg-blue-600"></div>
                </div>
              </div>

              {/* Java */}
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">Java</span>

                  <span className="text-gray-500">75%</span>
                </div>

                <div className="h-2 rounded-full bg-gray-200">
                  <div className="h-2 w-[75%] rounded-full bg-blue-600"></div>
                </div>
              </div>

              {/* DSA */}
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">DSA</span>

                  <span className="text-gray-500">68%</span>
                </div>

                <div className="h-2 rounded-full bg-gray-200">
                  <div className="h-2 w-[68%] rounded-full bg-blue-600"></div>
                </div>
              </div>

              {/* Backend */}
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">Backend</span>

                  <span className="text-gray-500">82%</span>
                </div>

                <div className="h-2 rounded-full bg-gray-200">
                  <div className="h-2 w-[82%] rounded-full bg-blue-600"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">Performance</h2>

            <p className="mt-1 text-sm text-gray-500">This month's summary</p>

            <div className="mt-6 flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-blue-600">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">87%</p>

                  <p className="text-sm text-gray-500">Score</p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Assignments</span>

                <span className="font-medium text-gray-900">24/28</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Quizzes</span>

                <span className="font-medium text-gray-900">18/20</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Projects</span>

                <span className="font-medium text-gray-900">6/8</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your latest learning activities
          </p>

          <div className="mt-6 divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-gray-900">
                  Completed React Hooks
                </p>

                <p className="text-sm text-gray-500">React Development</p>
              </div>

              <span className="text-sm text-green-600">Completed</span>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-gray-900">Completed DSA Quiz</p>

                <p className="text-sm text-gray-500">Score: 92%</p>
              </div>

              <span className="text-sm text-blue-600">Quiz</span>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-gray-900">
                  Started Node.js Course
                </p>

                <p className="text-sm text-gray-500">Backend Development</p>
              </div>

              <span className="text-sm text-orange-500">In Progress</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
