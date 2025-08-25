import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
});

function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await addDoc(collection(db, "waitlist"), {
        email: data.email,
        timestamp: new Date(),
      });
      navigate("/thanks");
    } catch (error) {
      console.error("Error saving email:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-4"
    >
      <input
        {...register("email")}
        type="email"
        placeholder="Enter your email"
        className="p-4 w-full md:w-96 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      <button
        type="submit"
        className="bg-blue-500 text-white p-4 rounded-lg text-lg hover:bg-blue-600 transition cursor-pointer w-full md:w-96"
      >
        Get Early Access
      </button>
    </form>
  );
}

export default SignUpForm;
