export async function submitAdmission(values) {
  console.info("Admission submitted (demo)", values);
  await new Promise((resolve) => setTimeout(resolve, 600));
}