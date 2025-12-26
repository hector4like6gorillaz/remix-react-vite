import { FaRegFile, FaRegFileExcel } from 'react-icons/fa6'
import { IoMdCheckmarkCircleOutline } from 'react-icons/io'
import { IoFileTrayFullOutline } from 'react-icons/io5'
import { MdOutlineMailOutline } from 'react-icons/md'

const Instrucctions = () => {
  return (
    <div className='flex flex-col items-center justify-center h-fit w-[16.67rem] gap-1.5 bg-black-100 rounded-2xl py-spacing-1-r'>
      <div className='flex items-center justify-between'>
        <div className='w-[20%] h-full flex items-center justify-center'>
          <FaRegFileExcel className='fill-primary w-[2rem]! h-[2.3rem]!' />
        </div>
        <div className='w-[80%]'>
          <p className='text-[0.9rem] font-BariolBold!'>Archivos Permitidos</p>
          <p className='text-[0.8rem]'>
            Solo se permiten archivos de excel en formato{' '}
            <span className='font-BariolBold!'>.xlsx</span>.
          </p>
        </div>
      </div>
      <div className='flex items-center justify-between'>
        <div className='w-[20%] h-full flex items-center justify-center'>
          <IoFileTrayFullOutline className='stroke-primary w-[2.3rem]! h-10!' />
        </div>
        <div className='w-[80%]'>
          <p className='text-[0.9rem] font-BariolBold!'>Limite de Registros</p>
          <p className='text-[0.8rem]'>
            El archivo debe contener máximo <span className='font-BariolBold!'>1000</span> filas de
            datos.
          </p>
        </div>
      </div>
      <div className='flex items-center justify-between'>
        <div className='w-[20%] h-full flex items-center justify-center'>
          <FaRegFile className='fill-primary w-[2rem]! h-[2.3rem]!' />
        </div>
        <div className='w-[80%]'>
          <p className='text-[0.9rem] font-BariolBold!'>Estructura del Archivo</p>
          <p className='text-[0.8rem]'>
            El archivo debe tener <span className='font-BariolBold!'>una sola hoja</span> de
            trabajo.
          </p>
        </div>
      </div>
      <div className='flex items-center justify-between'>
        <div className='w-[20%] h-full flex items-center justify-center'>
          <MdOutlineMailOutline className='fill-primary w-[2.4rem]! h-[2.4rem]!' />
        </div>
        <div className='w-[80%]'>
          <p className='text-[0.9rem] font-BariolBold!'>Entrega por Correo</p>
          <p className='text-[0.8rem]'>
            Los resultados serán enviados automáticamente a tu correo{' '}
            <span className='font-BariolBold! text-primary'>user@anaseguros.com.mx</span>.
          </p>
        </div>
      </div>
      <div className='flex items-center justify-between'>
        <div className='w-[20%] h-full flex items-center justify-center'>
          <IoMdCheckmarkCircleOutline className='fill-primary w-[2.3rem]! h-[2.3rem]!' />
        </div>
        <div className='w-[80%]'>
          <p className='text-[0.9rem] font-BariolBold!'>Proceso</p>
          <p className='text-[0.8rem]'>
            Una vez subido el archivo, los resultados del claveteo y el archivo{' '}
            <span className='font-BariolBold!'>CMNC</span> seran enviados a tu correo electrónico.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Instrucctions
