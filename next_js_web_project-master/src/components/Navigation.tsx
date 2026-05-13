import NavLinkItem from "./NavLinkItem";

export default function Navigation() {
  const navItem = [
    { name: "home", href: "/" },
    { name: "account", href: "/account" },
    { name: "Products", href: "/products" },
  ];

  return (
    <ul className="flex gap-4 justify-around">
      {navItem.map((item) => (
        <NavLinkItem key={item.name} {...item} />
      ))}
    </ul>
  );
}
