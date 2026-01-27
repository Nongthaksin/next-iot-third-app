import Image from "next/image";
export default function Page() {
  return (
    <div className="p-10 w-3/4 mx-auto mt-20 border border-gray-100 rounded-x1
    flex flex-col justify-center items-center
    shadow-xl">
      <Image
      src="https://images.pexels.com/photos/209224/pexels-photo-209224.jpeg"
      /> 


      <h1 className="text-3xl text-center text-blue-600 font-bold">
      Calculator Varity
      <br />
      โปรแกรมคำนวณหลากหลายแบบ
      </h1>
    </div>
  );
}