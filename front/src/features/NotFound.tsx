import { BackgroundModal } from "./Auth/loginElements";
import dog404 from '../assets/dog_404.png';

function NotFound() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '80vh',
      width: '100vw'
    }}>
      <BackgroundModal style={{ flexDirection: 'column' }}>
        <img src={dog404} alt="Cachorro 404" width={250} />
        <h1 style={{ paddingTop: 15, paddingBottom: 10 }}>404</h1>
        <h3>Página não encontrada. </h3>
      </BackgroundModal>
    </div>
  );
}

export default NotFound;