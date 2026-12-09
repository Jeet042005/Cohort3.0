import React from "react";
import { NavLink } from "react-router";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:py-28">
          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              🚀 Build. Learn. Grow.
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Build your skills.
              <span className="block text-blue-600">Build your future.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Learn modern technologies, improve your skills, and create
              real-world projects with a platform designed to help you grow as a
              developer.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <NavLink
                to="/register"
                className="rounded-lg bg-blue-600 px-6 py-3 text-center font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg"
              >
                Get Started
              </NavLink>

              <NavLink
                to="/services"
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-center font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600"
              >
                Explore Services
              </NavLink>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">10K+</h3>
                <p className="text-sm text-gray-500">Active Users</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">50+</h3>
                <p className="text-sm text-gray-500">Courses</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">95%</h3>
                <p className="text-sm text-gray-500">Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-200 opacity-60 blur-2xl"></div>

            <div className="relative rounded-3xl border border-gray-200 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
              <div className="rounded-2xl bg-gray-50 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Welcome back</p>

                    <h2 className="mt-1 text-xl font-bold">Your Dashboard</h2>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    ✓
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-white p-4 shadow-sm">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">
                      Learning Progress
                    </span>

                    <span className="text-sm font-semibold text-blue-600">
                      72%
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                    <div className="h-full w-[72%] rounded-full bg-blue-600"></div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4 shadow-sm">
                    <p className="text-sm text-gray-500">Courses</p>

                    <h3 className="mt-2 text-2xl font-bold">12</h3>
                  </div>

                  <div className="rounded-xl bg-white p-4 shadow-sm">
                    <p className="text-sm text-gray-500">Completed</p>

                    <h3 className="mt-2 text-2xl font-bold">8</h3>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">Recent Activity</p>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-blue-100"></div>

                      <div>
                        <p className="text-sm font-medium">
                          React Fundamentals
                        </p>

                        <p className="text-xs text-gray-500">Completed today</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-indigo-100"></div>

                      <div>
                        <p className="text-sm font-medium">
                          JavaScript Advanced
                        </p>

                        <p className="text-xs text-gray-500">80% completed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Everything you need to grow
            </h2>

            <p className="mt-4 text-gray-600">
              A simple and powerful platform designed to help you learn,
              practice and build real-world skills.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-600">
                ⚡
              </div>

              <h3 className="mt-5 text-xl font-semibold">Learn Faster</h3>

              <p className="mt-3 leading-7 text-gray-600">
                Access structured learning resources that help you understand
                concepts clearly and efficiently.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
                💻
              </div>

              <h3 className="mt-5 text-xl font-semibold">Build Projects</h3>

              <p className="mt-3 leading-7 text-gray-600">
                Turn your knowledge into practical projects and develop skills
                that are useful in real-world applications.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-600">
                🎯
              </div>

              <h3 className="mt-5 text-xl font-semibold">Track Progress</h3>

              <p className="mt-3 leading-7 text-gray-600">
                Keep track of your learning journey and stay focused on your
                goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Simple Process
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Get started in three steps
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                1
              </div>

              <h3 className="mt-5 text-xl font-semibold">Create an Account</h3>

              <p className="mt-3 text-gray-600">
                Sign up and create your personal account in just a few seconds.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                2
              </div>

              <h3 className="mt-5 text-xl font-semibold">Explore</h3>

              <p className="mt-3 text-gray-600">
                Explore courses, resources and services that match your
                interests.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                3
              </div>

              <h3 className="mt-5 text-xl font-semibold">Start Learning</h3>

              <p className="mt-3 text-gray-600">
                Learn, practice and build projects to improve your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-8 py-14 text-center shadow-xl sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to start your journey?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Create your account today and take the next step toward achieving
            your goals.
          </p>

          <NavLink
            to="/register"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-gray-100"
          >
            Create Account
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;
