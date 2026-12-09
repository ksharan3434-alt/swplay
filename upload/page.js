import { redirect } from "next/navigation";
import { auth } from "@/auth";
import UploadForm from "@/components/UploadForm";
import { categories } from "@/lib/static";

export const metadata = { title: "Upload | Science World Play" };
export default async function Upload() {
  if (!(await auth())?.user) redirect("/login");
  return <UploadForm categories={categories.filter((c) => c !== "All")} />;
}
