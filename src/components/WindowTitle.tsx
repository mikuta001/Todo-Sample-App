type WindowTitleProps = {
  enTitle: string;
  jpTitle: string;
}

const WindowTitle = ({enTitle, jpTitle}: WindowTitleProps) => {
  return (
    <div>
      <p className="text-sm font-medium text-sky-700">{enTitle}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{jpTitle}</h1>
    </div>
  );
};

export default WindowTitle;
