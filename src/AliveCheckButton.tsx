interface AliveCheckButtonProps {
  onCheck: () => void;
  aliveCheck: boolean | null;
}

function AliveCheckButton({ onCheck, aliveCheck }: AliveCheckButtonProps) {
  return (
    <div>
      <button onClick={onCheck}>Check if alive</button>
      {aliveCheck !== null && (
        <p>
          {aliveCheck
            ? "All authors are still alive"
            : "Not all authors are alive"}
        </p>
      )}
    </div>
  );
}

export default AliveCheckButton;
