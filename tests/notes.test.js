const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
const Note = require("../src/models/Note");

beforeAll(async () => {
  await mongoose.connect("mongodb://localhost:27017/case-notes-api-test");
});

afterEach(async () => {
  await Note.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Notes API", () => {
  test("creates a note for a user", async () => {
    const response = await request(app)
      .post("/users/123/notes")
      .send({
        type: "communication",
        text: "User reported a change of address"
      });

    expect(response.status).toBe(201);
    expect(response.body.userId).toBe("123");
    expect(response.body.type).toBe("communication");
    expect(response.body.text).toBe("User reported a change of address");
  });

  test("returns notes for a user", async () => {
    await Note.create({
      userId: "123",
      type: "update",
      text: "User updated their contact number"
    });

    const response = await request(app).get("/users/123/notes");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].text).toBe("User updated their contact number");
  });

  test("filters notes by type", async () => {
    await Note.create({
      userId: "123",
      type: "communication",
      text: "User called the service centre"
    });

    await Note.create({
      userId: "123",
      type: "update",
      text: "User updated their contact number"
    });

    const response = await request(app).get("/users/123/notes?type=update");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].type).toBe("update");
  });

  test("returns 400 when required fields are missing", async () => {
    const response = await request(app)
      .post("/users/123/notes")
      .send({
        type: "communication"
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("type and text are required");
  });
});