type PropsType = {
  title: string;
};
const Header = ({ title }: PropsType) => {
  return <h1 className="text-3xl font-bold mb-0 text-white/90">{title}</h1>;
};

export default Header;
