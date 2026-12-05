import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const workspace = await readFile(new URL("../workspace.js", import.meta.url), "utf8");

test("weekly planner assigns Monday to Friday to the five named robotics volumes", () => {
  const expected = [
    'data-schedule-day="1"><b>Monday</b><span>Volume 1 · Robotics Fundamentals</span>',
    'data-schedule-day="2"><b>Tuesday</b><span>Volume 2 · Electronics for Robotics</span>',
    'data-schedule-day="3"><b>Wednesday</b><span>Volume 3 · Mechanical Robotics</span>',
    'data-schedule-day="4"><b>Thursday</b><span>Volume 4 · LEGO EV3 and Arduino Robotics</span>',
    'data-schedule-day="5"><b>Friday</b><span>Volume 5 · Autonomous Robotics</span>',
  ];
  for (const item of expected) assert.ok(workspace.includes(item), `Missing planner entry: ${item}`);
});

test("Saturday is integration and review, while Sunday remains rest or optional review", () => {
  assert.ok(workspace.includes('data-schedule-day="6"><b>Saturday</b><span>Integration, review and Python support practice</span>'));
  assert.ok(workspace.includes('data-schedule-day="0"><b>Sunday</b><span>Rest or optional review</span>'));
});

test("Python is a supporting track rather than a separate weekly volume", () => {
  assert.ok(workspace.includes("Python is a supporting programming track, not a sixth volume or a separate weekday."));
  assert.ok(workspace.includes("use Python for a small robotics-related exercise"));
  assert.ok(!workspace.includes('data-schedule-day="3"><b>Wednesday</b><span>Python programming</span>'));
});

test("scheduled research is clearly separated from the browser study planner", () => {
  assert.ok(workspace.includes("Separate external task · daily at 7:00 PM IST · not run by this webpage"));
  assert.ok(workspace.includes("The external research task currently starts at the same clock time as the study session"));
  assert.ok(workspace.includes("it is not triggered by this page and does not count as study time"));
});

test("planner date, weekday, and task labels use India Standard Time", () => {
  assert.ok(workspace.includes('timeZone:"Asia/Kolkata"'));
  assert.ok(workspace.includes("const getIndiaDay=()=>"));
  assert.ok(workspace.includes("const parts=indiaDateParts()"));
  assert.ok(!workspace.includes("const today=new Date().getDay()"));
  assert.ok(!workspace.includes("localDate.getFullYear()"));
});

test("Thursday includes the core serial communication interfaces", () => {
  assert.ok(workspace.includes("serial communication (I²C, SPI, UART), including 7-bit I²C address-space limits and reserved-address concepts (128 patterns are not 128 guaranteed usable devices; duplicate module addresses matter), open-drain SDA/SCL with pull-ups, bus-capacitance effects, and board-specific datasheet checks"));
});

test("EV3 Classroom remains the school default and EV3 MicroPython is optional", () => {
  assert.ok(workspace.includes("EV3 Classroom remains the school default"));
  assert.ok(workspace.includes("EV3 MicroPython is optional only with teacher-approved compatible setup"));
});


test("Volume 4 keeps I2C electrical-layer concepts at theory level", () => {
  assert.ok(workspace.includes("open-drain SDA/SCL with pull-ups"));
  assert.ok(workspace.includes("bus-capacitance effects"));
  assert.ok(workspace.includes("Nano ESP32 3.3 V pin-level limit"));
  assert.ok(workspace.includes("board-specific datasheet checks"));
});


test("Volume 4 flags Nano ESP32 board-level voltage compatibility", () => {
  assert.ok(workspace.includes("Nano ESP32 3.3 V pin-level limit"));
});

test("Friday introduces wheel odometry as an estimate and explains accumulated drift", () => {
  assert.ok(workspace.includes("wheel odometry (motion estimated from wheel-encoder changes)"));
  assert.ok(workspace.includes("why odometry drift should be cross-checked with external sensors"));
  assert.ok(workspace.includes("cameras or range sensors"));
});

test("EV3 Classroom is treated as a retired legacy tool with teacher-verified installation status", () => {
  assert.ok(workspace.includes("LEGO currently lists EV3 Classroom v1.5.0.1 on its retired-products download page"));
  assert.ok(workspace.includes("a prior help article's stated July 2026 download window has passed"));
  assert.ok(workspace.includes("any new installation must be checked with the teacher or school IT"));
  assert.ok(workspace.includes("EV3 Classroom remains the school default when already installed through the school"));
});

test("Wednesday explains the gear-reduction speed–torque trade-off with a LEGO gear example", () => {
  assert.ok(workspace.includes("gear ratio and the speed–torque trade-off"));
  assert.ok(workspace.includes("8-tooth driver → 24-tooth driven gear = ideal 3:1 reduction"));
  assert.ok(workspace.includes("speed–torque trade-off"));
  assert.ok(workspace.includes("friction makes real output torque lower than ideal"));
});


test("Volume 3 includes wheel circumference, gearing, and chassis geometry", () => {
  assert.ok(workspace.includes("wheel geometry (circumference C = π × diameter; ideal travel = wheel rotations × C"));
  assert.ok(workspace.includes("adjusted for any gearbox ratio"));
  assert.ok(workspace.includes("wheel separation and centre-of-mass placement"));
});

test("Volume 5 distinguishes ideal differential-drive wheel-speed patterns and odometry drift", () => {
  assert.ok(workspace.includes("equal wheel speeds → straight; unequal speeds → curve; opposite directions → ideal pivot turn"));
  assert.ok(workspace.includes("r is wheel radius"));
  assert.ok(workspace.includes("L is wheel separation"));
  assert.ok(workspace.includes("localization"));
  assert.ok(workspace.includes("external sensors such as cameras or range sensors"));
});

test("planner provides primary-source references for wheel motion, kinematics, and stability", () => {
  assert.ok(workspace.includes("https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-with-wheels/"));
  assert.ok(workspace.includes("https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/"));
  assert.ok(workspace.includes("https://control.ros.org/lyrical/doc/ros2_controllers/diff_drive_controller/doc/userdoc.html"));
  assert.ok(workspace.includes("https://web.mae.ufl.edu/designlab/Class%20Projects/Background%20Information/Center%20of%20gravity.htm"));
});

test("Wednesday introduces manipulator links, joint types, degrees of freedom, and arm geometry", () => {
  assert.ok(workspace.includes("manipulator basics (links, joints and end-effector)"));
  assert.ok(workspace.includes("revolute and prismatic joints each contribute one degree of freedom"));
  assert.ok(workspace.includes("two-link planar-arm geometry"));
});

test("Thursday records current Arduino and upstream Nano ESP32 firmware listings without recommending previews", () => {
  assert.ok(workspace.includes("Nano ESP32 MicroPython status checked 5 Dec 2026"));
  assert.ok(workspace.includes("Arduino’s curated index search result lists preview build 20261117-v1.30.0-preview.298.g7622af7285 (17 Nov 2026)"));
  assert.ok(workspace.includes("upstream MicroPython Nano ESP32 search result lists preview v1.30.0-preview.365.ga6c05fd7c9 (3 Dec 2026)"));
  assert.ok(workspace.includes("directly parsed page still exposes the 26 Nov preview v1.30.0-preview.334.g6991212019"));
  assert.ok(workspace.includes("preview strings are informational only"));
  assert.ok(workspace.includes("no firmware flashing is part of this study plan"));
});

test("Friday introduces forward kinematics and distinguishes inverse kinematics", () => {
  assert.ok(workspace.includes("manipulator forward kinematics as the mapping from joint angles and link lengths to end-effector position"));
  assert.ok(workspace.includes("distinguish it from inverse kinematics"));
});

test("planner links to university manipulator kinematics and primary board references", () => {
  assert.ok(workspace.includes("https://opentextbooks.clemson.edu/wangrobotics/chapter/forward-kinematics/"));
  assert.ok(workspace.includes("https://docs.arduino.cc/micropython/"));
  assert.ok(workspace.includes("https://micropython.org/download/ARDUINO_NANO_ESP32/"));
  assert.ok(workspace.includes("https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/i2c.html"));
});


test("Friday includes the ideal differential-drive velocity equations and their no-slip assumption", () => {
  assert.ok(workspace.includes("v = (r/2)(φ̇R + φ̇L)"));
  assert.ok(workspace.includes("yaw rate Ω = (r/L)(φ̇R − φ̇L)"));
  assert.ok(workspace.includes("it assumes rolling without slipping"));
});

test("planner links to beginner differential-drive motion and Northwestern odometry references", () => {
  assert.ok(workspace.includes("https://www.roboticsbook.org/S52_diffdrive_actions"));
  assert.ok(workspace.includes("https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/"));
});

test("Friday explains encoder tick-to-distance odometry with documented counts per wheel revolution", () => {
  assert.ok(workspace.includes("encoder tick-to-distance Δs = 2πr·Δn/C"));
  assert.ok(workspace.includes("documented encoder counts per wheel revolution"));
  assert.ok(workspace.includes("use the actual encoder counting convention and drivetrain documentation rather than guessing C"));
  assert.ok(workspace.includes("centre travel ≈ (ΔsL + ΔsR)/2"));
  assert.ok(workspace.includes("heading change ≈ (ΔsR − ΔsL)/L"));
});


test("Thursday describes the live EV3 Classroom listing without implying support", () => {
  assert.ok(workspace.includes("LEGO currently lists EV3 Classroom v1.5.0.1 on its retired-products download page"));
  assert.ok(workspace.includes("no maintenance, updates, fixes, security patches or technical support"));
  assert.ok(workspace.includes("a prior help article's stated July 2026 download window has passed"));
  assert.ok(workspace.includes("the listing is not a support guarantee"));
});

test("Friday links to a university encoder tick-to-distance odometry example", () => {
  assert.ok(workspace.includes("https://robotics.caltech.edu/wiki/images/9/9a/CSME133a_Lab2_Instructions.pdf"));
});


test("Friday introduces beginner IMU concepts and sensor fusion with primary ROS references", () => {
  assert.ok(workspace.includes("a three-axis accelerometer senses specific force (including gravity’s contribution)"));
  assert.ok(workspace.includes("a three-axis gyroscope senses angular velocity"));
  assert.ok(workspace.includes("sensor fusion combines wheel-encoder odometry and IMU measurements"));
  assert.ok(workspace.includes("consistent units, timestamps, coordinate frames and measurement uncertainty"));
  assert.ok(workspace.includes("https://github.com/cra-ros-pkg/robot_localization/blob/rolling-devel/doc/state_estimation_nodes.rst"));
  assert.ok(workspace.includes("https://github.com/ros2/common_interfaces/blob/rolling/sensor_msgs/msg/Imu.msg"));
});


test("Tuesday adds ESP32 ADC resolution, calibration and board-specific limits as supporting electronics", () => {
  assert.ok(workspace.includes("ADC basics for sensor inputs"));
  assert.ok(workspace.includes("default 12-bit raw width (4096 levels)"));
  assert.ok(workspace.includes("reference-voltage variation, attenuation, calibration and noise"));
  assert.ok(workspace.includes("never infer a safe pin range from ADC resolution"));
  assert.ok(workspace.includes("https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/adc/"));
  assert.ok(workspace.includes("https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/adc_calibration.html"));
});

test("Friday adds ROS coordinate-frame conventions required for reliable IMU fusion", () => {
  assert.ok(workspace.includes("ROS REP-103 uses a right-handed body frame with x forward, y left, z up"));
  assert.ok(workspace.includes("distinguish robot/base_link, the IMU sensor frame and world/map/odom frames"));
  assert.ok(workspace.includes("ENU and NED are different conventions and must not be mixed"));
  assert.ok(workspace.includes("when no absolute yaw reference such as a magnetometer is available, yaw about the world-frame vertical axis can be arbitrary"));
  assert.ok(workspace.includes("ROS REP-145 documents IMU sensor-frame and mounting conventions"));
  assert.ok(workspace.includes("https://github.com/ros-infrastructure/rep/blob/master/rep-0103.rst"));
  assert.ok(workspace.includes("https://reps.openrobotics.org/rep-0145/"));
});
