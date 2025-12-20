import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();


const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export const insertMessage = async (message, role) => {
  try {
    const { data, error } = await supabase.from("messages").insert([
      {
        role: role,
        content: message,
      },
    ]);
    if (error) {
      console.error("Supabase Insert Error:", error);
    }
  } catch (error) {
    console.error("Unexpected Insert Error:", error);
  }
};

export const getMessages = async () => {
  try {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      console.error("Supabase Select Error:", error);
      return [];
    }
    return data;
  } catch (error) {
    console.error("Unexpected Select Error:", error);
    return [];
  }
};
