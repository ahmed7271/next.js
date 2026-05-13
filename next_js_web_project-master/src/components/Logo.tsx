import Image from "next/image";
import tree from "../../public/tree.jpg";
function Logo() {
  return <Image src={tree} alt="Logo" width={100} height={100} quality={40} />;
}

export default Logo;
