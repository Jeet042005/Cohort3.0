import React from "react";
import { NavLink } from "react-router";

const About = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              ✨ About MyBrand
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              We help people
              <span className="block text-blue-600">build their future.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              MyBrand is a modern learning platform designed to help people
              develop practical skills, explore new technologies, and turn their
              knowledge into real-world experience.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Learning should be practical and accessible.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              MyBrand was created with a simple idea: learning becomes more
              meaningful when you can apply what you learn.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Our platform brings together structured learning resources,
              practical projects, and tools that help users continuously improve
              their technical and professional skills.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you are just starting your journey or looking to
              strengthen your existing skills, MyBrand provides a simple
              environment to learn, practice, and grow.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-blue-200 opacity-50 blur-3xl"></div>

            <div className="relative rounded-3xl bg-gray-50 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                    🚀
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">Keep Growing</h3>

                    <p className="text-sm text-gray-500">
                      Learn something new every day.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-blue-50 p-5">
                    <p className="text-sm text-gray-500">Skills</p>

                    <h3 className="mt-2 text-3xl font-bold text-blue-600">
                      50+
                    </h3>
                  </div>

                  <div className="rounded-xl bg-indigo-50 p-5">
                    <p className="text-sm text-gray-500">Projects</p>

                    <h3 className="mt-2 text-3xl font-bold text-indigo-600">
                      100+
                    </h3>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-gray-50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Learning Progress
                    </span>

                    <span className="font-semibold text-blue-600">80%</span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                    <div className="h-full w-[80%] rounded-full bg-blue-600"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Our Purpose
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What drives us
            </h2>

            <p className="mt-4 text-gray-600">
              We believe continuous learning and practical experience can create
              meaningful opportunities.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-600">
                🎯
              </div>

              <h3 className="mt-5 text-2xl font-bold">Our Mission</h3>

              <p className="mt-4 leading-7 text-gray-600">
                Our mission is to make skill development simple, practical, and
                accessible by providing useful learning resources and real-world
                experiences.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                We aim to help learners move beyond theory and develop
                confidence through continuous practice.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
                🔭
              </div>

              <h3 className="mt-5 text-2xl font-bold">Our Vision</h3>

              <p className="mt-4 leading-7 text-gray-600">
                Our vision is to create a learning environment where anyone can
                discover their potential, develop valuable skills, and
                confidently prepare for the future.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                We believe technology should make learning easier, more
                engaging, and more connected to real-world needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              What We Offer
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Everything in one place
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl">
                📚
              </div>

              <h3 className="mt-5 text-lg font-semibold">Learning Resources</h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Structured resources to help you understand important concepts
                and technologies.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl">
                💻
              </div>

              <h3 className="mt-5 text-lg font-semibold">Practical Projects</h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Apply your knowledge by working on projects inspired by
                real-world applications.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl">
                📈
              </div>

              <h3 className="mt-5 text-lg font-semibold">Progress Tracking</h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Monitor your progress and stay motivated throughout your
                learning journey.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-xl">
                🌱
              </div>

              <h3 className="mt-5 text-lg font-semibold">Continuous Growth</h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Build consistent learning habits and continuously improve your
                skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Values
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Built around meaningful learning.
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Everything we build is guided by a few simple principles that
                keep the experience focused on the learner.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Simplicity</h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Keep learning experiences simple and easy to understand.
                </p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Practicality</h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Focus on skills that can be applied beyond the classroom.
                </p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Consistency</h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Encourage continuous learning and steady improvement.
                </p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Innovation</h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Embrace modern technologies and new ways of learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue-600">10K+</h3>
              <p className="mt-2 text-sm text-gray-500">Users</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue-600">50+</h3>
              <p className="mt-2 text-sm text-gray-500">Learning Resources</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue-600">100+</h3>
              <p className="mt-2 text-sm text-gray-500">Projects</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue-600">95%</h3>
              <p className="mt-2 text-sm text-gray-500">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-8 py-14 text-center shadow-xl sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Start building your future today.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Join MyBrand and start learning, practicing, and building skills
            that move you forward.
          </p>

          <NavLink
            to="/register"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-gray-100"
          >
            Get Started
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default About;
