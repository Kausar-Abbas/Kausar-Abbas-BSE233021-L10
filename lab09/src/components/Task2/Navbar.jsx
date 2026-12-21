function Navbar() {
  const links = [
    "Home",
    "Components",
    "About"
  ];

  return (
    <nav className="navbar">
      <h2>UI Component Kit</h2>

      <div className="nav-links">
        {links.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
          >
            {link}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
