import { Modal, type ModalProps } from 'antd'
import './custom-modal.css'

interface ModalCustomProps extends ModalProps {
  children?: React.ReactNode
}

const ModalCustom = ({ children, className, ...rest }: ModalCustomProps) => {
  return (
    <Modal {...rest} className={`my-custom-modal-override ${className || ''}`}>
      {children}
    </Modal>
  )
}

export default ModalCustom
