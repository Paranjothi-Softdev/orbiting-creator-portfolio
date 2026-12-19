import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { ContactSection, validate } from "@/components/sections/Contact";
import { profile } from "@/data/portfolio";

vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));
vi.mock("sonner", () => ({ toast: { custom: vi.fn() } }));
vi.mock("@/components/site/Motion", () => ({
  Reveal: ({ children, className }: { children: ReactNode; className?: string }) => <div className={className}>{children}</div>,
}));

const sendMock = vi.mocked(emailjs.send);
const validFields = { name: "Jane Doe", email: "jane@example.com", subject: "Project enquiry", message: "I would like to discuss a project." };

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Full Name"), { target: { value: validFields.name } });
  fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: validFields.email } });
  fireEvent.change(screen.getByLabelText("Subject"), { target: { value: validFields.subject } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: validFields.message } });
}

describe("contact form", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    sendMock.mockResolvedValue({ status: 200, text: "OK" });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("rejects invalid contact details", () => {
    expect(validate({ name: "J", email: "not-an-email", subject: "Hi", message: "Short" })).toEqual({
      name: "Please enter your name.",
      email: "Enter a valid email address.",
      subject: "Add a short subject.",
      message: "Message should be at least 10 characters.",
    });
  });

  it("opens an in-page composer and sends to the fixed Gmail recipient", async () => {
    render(<ContactSection />);
    fireEvent.click(screen.getByRole("button", { name: "Write a message to paranjothi.career@gmail.com" }));
    expect(screen.getByRole("dialog", { name: "New message" })).toBeInTheDocument();
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));
    await waitFor(() => expect(sendMock).toHaveBeenCalledWith(
      "service_test", "template_test",
      expect.objectContaining({ to_email: "paranjothi.career@gmail.com", reply_to: "jane@example.com" }),
      { publicKey: "public_test" },
    ));
    await waitFor(() => expect(toast.custom).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send Message →" })).toBeInTheDocument();
  });

  it("sends the message through EmailJS with the visitor as the reply address", async () => {
    render(<ContactSection />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));

    await waitFor(() => expect(sendMock).toHaveBeenCalledWith(
      "service_test",
      "template_test",
      {
        from_name: validFields.name,
        from_email: validFields.email,
        reply_to: validFields.email,
        subject: validFields.subject,
        message: validFields.message,
        to_email: profile.email,
        to_name: profile.name,
      },
      { publicKey: "public_test" },
    ));
    expect(await screen.findByText("Message sent successfully. Thanks for reaching out!")).toBeInTheDocument();
  });

  it("does not call EmailJS when configuration is missing", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "");
    render(<ContactSection />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));

    expect(await screen.findByText(/Email sending is not configured yet/)).toBeInTheDocument();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("uses the configured EmailJS template when no environment override exists", async () => {
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", undefined);
    render(<ContactSection />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));

    await waitFor(() => expect(sendMock).toHaveBeenCalledWith(
      "service_test",
      "template_8hdajb8",
      expect.objectContaining({ to_email: "paranjothi.career@gmail.com" }),
      { publicKey: "public_test" },
    ));
  });

  it("sends using the complete configured EmailJS settings without environment overrides", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", undefined);
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", undefined);
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", undefined);
    render(<ContactSection />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));

    await waitFor(() => expect(sendMock).toHaveBeenCalledWith(
      "service_4hlte3c",
      "template_8hdajb8",
      expect.objectContaining({ to_email: "paranjothi.career@gmail.com" }),
      { publicKey: "qhTJbDbuLqTAp1tlk" },
    ));
    expect(await screen.findByRole("status")).toHaveTextContent("Message sent successfully");
  });

  it("prevents the browser's default navigation when submitting a contact message", async () => {
    render(<ContactSection />);
    fillValidForm();
    const form = screen.getByRole("button", { name: "Send Message →" }).closest("form");
    if (!form) throw new Error("Contact form is missing");
    const submission = new Event("submit", { bubbles: true, cancelable: true });
    fireEvent(form, submission);

    expect(submission.defaultPrevented).toBe(true);
    await waitFor(() => expect(sendMock).toHaveBeenCalledTimes(1));
  });

  it("opens the success toast only after EmailJS accepts the message", async () => {
    let resolveSend: ((value: { status: number; text: string }) => void) | undefined;
    sendMock.mockImplementation(() => new Promise((resolve) => { resolveSend = resolve; }));
    render(<ContactSection />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));
    expect(toast.custom).not.toHaveBeenCalled();
    if (!resolveSend) throw new Error("EmailJS send was not started");
    resolveSend({ status: 200, text: "OK" });
    await waitFor(() => expect(toast.custom).toHaveBeenCalledTimes(1));
  });

  it("does not show a success toast when delivery fails", async () => {
    sendMock.mockRejectedValue({ status: 500, text: "Send failed" });
    render(<ContactSection />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: "Send Message →" }));
    await screen.findByRole("alert");
    expect(toast.custom).not.toHaveBeenCalled();
  });
});
