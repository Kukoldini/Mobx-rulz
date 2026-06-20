import trashIcon from '../../../assets/Trash.svg';
import './DeleteButton.css';

type Props = {
  onClick: () => void;
};

export function DeleteButton({ onClick }: Props) {
  return (
    <button className="delete-button" onClick={onClick}>
      <img src={trashIcon} alt="Удалить" />
    </button>
  );
}