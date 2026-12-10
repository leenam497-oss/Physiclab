// Nền không gian của Hero: tinh vân nhiều lớp, thiên hà xoắn ốc, hai lớp sao nhấp nháy (thuần CSS, không tải ảnh)
// và phần Trái Đất ở góc dưới bên trái. Toàn bộ nằm sau nội dung chữ.
const SpaceBackdrop = () => (
    <div aria-hidden className="sls-backdrop">
        <div className="sls-nebula" />
        <div className="sls-stars sls-stars--a" />
        <div className="sls-stars sls-stars--b" />
        <div className="sls-galaxy" />
        <div className="sls-horizon" />
    </div>
)

export default SpaceBackdrop
