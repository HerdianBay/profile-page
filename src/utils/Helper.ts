export const formatGender = (gender: string | undefined) =>
  gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : "N/A";

export const formatDate = (date: string | undefined) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "numeric",
        day: "numeric",
      })
    : "N/A";
