import './Footer.css'
import { FaPlay, FaBackward, FaCaretLeft } from 'react-icons/fa'
export default function Footer({ currentPage, setCurrentPage }) {
  function handleNext() {
    setCurrentPage(currentPage + 1);
  }
  function handlePrev() {
    setCurrentPage(currentPage - 1);
  }
  return (
    <footer className="footer">
      <div className="items">
        {currentPage > 1 && <FaCaretLeft size={30} onClick={handlePrev} />}
        <p>{currentPage}</p>
        {currentPage < 13 && <FaPlay onClick={handleNext} />}
      </div>
      <p id="last">© 2023 PraizTech. All rights reserved.</p>
    </footer>
  )
}
