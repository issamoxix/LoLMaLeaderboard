import toast from "react-hot-toast";

const style = {
  borderRadius: "10px",
  background: "#1c2036",
  color: "#eef0fb",
  border: "1px solid #2c3252",
};

export const notifySuccess = (message) => toast.success(message, { style });
export const notifyError = (message) => toast.error(message, { style });

// Adds a summoner, or refreshes one that is already registered.
export async function saveSummoner(name) {
  try {
    const res = await fetch(`/api/add?name=${encodeURIComponent(name)}`);
    const json = await res.json();
    return res.ok && !json.error;
  } catch (e) {
    return false;
  }
}
