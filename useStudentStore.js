
import { create } from "zustand";
import { toast } from "react-toastify";
import { supabase } from "./supabaseClient";

export const useStudentStore = create((set) => ({
    students: [],
    loading: false,
    error: null,

    addRecord: async (student) => {
        try {
            const { error } = await supabase
                .from("students")
                .insert(student);

            if (error) throw error;
            toast.success("Student added successfully!");
        } catch (err) {
            console.error("addRecord error:", err);
            toast.error(err.message || "Action failed...");
            throw err;
        }
    },

    updateRecord: async (id, updates) => {
        set({ loading: true, error: null });

        try {
            const { error } = await supabase
                .from("students")
                .update(updates)
                .eq("id", id);

            if (error) throw error;
            toast.success("Student updated successfully!");
        } catch (err) {
            console.error("updateRecord error:", err);
            toast.error(err.message || "Action failed...");
            throw err;
        } finally {
            set({ loading: false });
        }
    },

    getRecords: async () => {
        set({ loading: true, error: null });

        try {
            const { data, error } = await supabase
                .from("students")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;
            set({ students: data ?? [] });

        } catch (err) {
            console.error("getRecords error:", err);
            set({ error: err.message || "Unable to load student records." });
            toast.error(err.message || "Action failed...");
        } finally {
            set({ loading: false });
        }
    },

    deleteRecord: async (id) => {
        try {
            const { error } = await supabase
                .from("students")
                .delete()
                .eq("id", id);

            if (error) throw error;

            set((store) => ({
                students: store.students.filter(
                    (student) => student.id !== id
                ),
            }));

            toast.success("Student removed successfully!");

        } catch (err) {
            console.error("deleteRecord error:", err);
            toast.error(err.message || "Action failed...");
        }
    },
}));
