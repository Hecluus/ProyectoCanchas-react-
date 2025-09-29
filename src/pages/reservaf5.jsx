import fotoPerfil1 from '../assets/img/fotoPerfil1.jpeg'
import fotoPerfil2 from '../assets/img/fotoPerfil2.jpeg'
import fotoPerfil3 from '../assets/img/fotoPerfil3.jpeg'

export const Reservaf5 = () => {
  return (
    <div className='contenedor-principal'>
        <h1 className="text-center text-light" id="ttl-reserva">Rerserva F5</h1>
        <section id="seccion-reserva">
            <div className="container reserva-contenedor bg-light rounded-4 shadow-lg mt-4">
                <h2 className="fs-3 text-center"><b>Realiza tu Reserva</b></h2>
                <div className="dia pb-1 d-flex justify-content-center">
                    <label><b className="fs-6">Selecciona un dia:</b>
                        <input type="date" name="" id="cal" className='form-control bg-primary'/>
                    </label>
                </div>
                <div className="mr-5 d-flex flex-flow-wrap align-items-center">
                    <div id="reservado"></div>
                    <span><b>Reservado</b></span>
                    <div id="disponible"></div>
                    <span><b>Disponible</b></span>
                </div>
                <div className="text-center container" id="reserva">
                    <div className="row">
                        <div className="col grid-item-hora col-md-1 border-start-0"></div>
                        <div className="col grid-item-hora"><b>11</b></div>
                        <div className="col grid-item-hora"><b>12</b></div>
                        <div className="col grid-item-hora"><b>13</b></div>
                        <div className="col grid-item-hora"><b>14</b></div>
                        <div className="col grid-item-hora"><b>15</b></div>
                        <div className="col grid-item-hora"><b>16</b></div>
                        <div className="col grid-item-hora"><b>17</b></div>
                        <div className="col grid-item-hora"><b>18</b></div>
                        <div className="col grid-item-hora"><b>19</b></div>
                        <div className="col grid-item-hora"><b>20</b></div>
                        <div className="col grid-item-hora"><b>21</b></div>
                        <div className="col grid-item-hora"><b>22</b></div>
                        <div className="col grid-item-hora"><b>23</b></div>
                        <div className="col grid-item-hora"><b>24</b></div>
                        <div className="col grid-item-hora"><b>1</b></div>
                    </div>
                    <div className="row">
                        <div className="col grid-item col-md-1 bg-black border-start-0"><b>cancha 1</b></div>
                        <div className="col grid-item col-vacia dropdown">
                            <button className="w-100 h-100 border-0 bg-transparent" type="button" data-bs-toggle="dropdown"
                                aria-expanded="false"></button>
                            <div className="dropdown-menu bg-light">
                                <div className="d-flex flex-column align-items-center">
                                    <div className="d-flex flex-flow-wrap mt-3 border-bottom border-black p-1 info-dd-1">
                                        <div className="mx-4">
                                            {/* <img src="../Assets/img/cancha-de-futbol.png" alt="" width="30px" height="30px"> */}
                                            <span className="dpdn-span"><b>Cancha 1</b></span>
                                        </div>
                                        <div className="mx-5">
                                            {/* <img src="../Assets/img/reloj.png" alt="" width="30px" height="30px"> */}
                                            <span className="dpdn-span"><b>11:00</b></span>
                                        </div>
                                    </div>
                                    <div className="border-bottom border-black contenedor-info-dd-2">
                                        <div className="m-3 p-1 border border-success rounded-4 bg-opacity-50 bg-success">
                                            <span className="mx-5">$30.000</span>
                                            <span className="mx-5">60 min</span>
                                        </div>
                                    </div>
                                    <a href="./404Page.html"><button type="button" className="m-2 btn-reserva">Reserva</button></a>
                                </div>
                            </div>
                        </div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                    </div>
                    <div className="row">
                        <div className="col grid-item col-md-1 bg-black border-start-0"><b>cancha 2</b></div>
                        <div className="col grid-item col-vacia dropdown">
                            <button className="w-100 h-100 border-0 bg-transparent" type="button" data-bs-toggle="dropdown"
                                aria-expanded="false"></button>
                            <div className="dropdown-menu bg-light">
                                <div className="d-flex flex-column align-items-center">
                                    <div className="d-flex flex-flow-wrap mt-3 border-bottom border-black p-1 info-dd-1">
                                        <div className="mx-4">
                                            {/* <img src="../Assets/img/cancha-de-futbol.png" alt="" width="30px" height="30px"> */}
                                            <span className="dpdn-span"><b>Cancha 2</b></span>
                                        </div>
                                        <div className="mx-5">
                                            {/* <img src="../Assets/img/reloj.png" alt="" width="30px" height="30px"> */}
                                            <span className="dpdn-span"><b>11:00</b></span>
                                        </div>
                                    </div>
                                    <div className="border-bottom border-black contenedor-info-dd-2">
                                        <div className="m-3 p-1 border border-success rounded-4 bg-opacity-50 bg-success">
                                            <span className="mx-5">$30.000</span>
                                            <span className="mx-5">60 min</span>
                                        </div>
                                    </div>
                                    <a href="./404Page.html"><button type="button" className="m-2 btn-reserva" role="button">Reserva</button></a>
                                </div>
                            </div>
                        </div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                    </div>
                    <div className="row">
                        <div className="col grid-item col-md-1 bg-black border-start-0"><b>cancha 3</b></div>
                        <div className="col grid-item col-vacia dropdown">
                            <button className="w-100 h-100 border-0 bg-transparent" type="button" data-bs-toggle="dropdown"
                                aria-expanded="false"></button>
                            <div className="dropdown-menu bg-light">
                                <div className="d-flex flex-column align-items-center">
                                    <div className="d-flex flex-flow-wrap mt-3 border-bottom border-black p-1 info-dd-1">
                                        <div className="mx-4">
                                            {/* <img src="../Assets/img/cancha-de-futbol.png" alt="" width="30px" height="30px"> */}
                                            <span className="dpdn-span"><b>Cancha 3</b></span>
                                        </div>
                                        <div className="mx-5">
                                            {/* <img src="../Assets/img/reloj.png" alt="" width="30px" height="30px"> */}
                                            <span className="dpdn-span"><b>11:00</b></span>
                                        </div>
                                    </div>
                                    <div className="border-bottom border-black contenedor-info-dd-2">
                                        <div className="m-3 p-1 border border-success rounded-4 bg-opacity-50 bg-success">
                                            <span className="mx-5">$30.000</span>
                                            <span className="mx-5">60 min</span>
                                        </div>
                                    </div>
                                    <a href="./404Page.html"><button type="button" className="m-2 btn-reserva" role="button">Reserva</button></a>
                                </div>
                            </div>
                        </div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                        <div className="col grid-item col-vacia"></div>
                    </div>
                </div>
            </div>
        </section>
        <section className="seccion-comentarios-contenedor">
            <h2 className="text-center">Comentarios</h2>
            <article className="post-comentario rounded-4">
                <div className="usuario-contenedor d-flex justify-content-between w-100">
                    <div className="usuario-comentario d-flex p-3">
                        <img className="imagen-usuario-comentario" src={fotoPerfil3} alt="foto de perfil"/>
                        <div className="usuario-datos">
                            <span className="nombre-perfil-comentario"><b>Juan Rodriguez</b></span>
                            <br />
                            <span className="dia">hace 22 dias</span>
                        </div>
                    </div>
                </div>
                <div className="comentario">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam cumque blanditiis saepe nostrum
                    necessitatibus aspernatur distinctio nulla amet cupiditate dignissimos, voluptate esse ex fuga, quas
                    reiciendis quisquam. Cupiditate, eum nesciunt!
                </div>
            </article>
            <article className="post-comentario rounded-4">
                <div className="usuario-contenedor d-flex justify-content-between w-100">
                    <div className="usuario-comentario d-flex p-3">
                        <img className="imagen-usuario-comentario" src={fotoPerfil2} alt="foto de perfil"/>
                        <div className="usuario-datos">
                            <span className="nombre-perfil-comentario"><b>Roberto</b></span>
                            <br/>
                            <span className="dia">hace 15 dias</span>
                        </div>
                    </div>
                </div>
                <div className="comentario">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam cumque blanditiis saepe nostrum
                    necessitatibus aspernatur distinctio nulla amet cupiditate dignissimos, voluptate esse ex fuga, quas
                    reiciendis quisquam. Cupiditate, eum nesciunt!
                </div>
            </article>
            <article className="post-comentario rounded-4">
                <div className="usuario-contenedor d-flex justify-content-between w-100">
                    <div className="usuario-comentario d-flex p-3">
                        <img className="imagen-usuario-comentario" src={fotoPerfil1} alt="foto de perfil"/>
                        <div className="usuario-datos">
                            <span className="nombre-perfil-comentario"><b>Pepe</b></span>
                            <br/>
                            <span className="dia">hace 10 dias</span>
                        </div>
                    </div>
                </div>
                <div className="comentario">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam cumque blanditiis saepe nostrum
                    necessitatibus aspernatur distinctio nulla amet cupiditate dignissimos, voluptate esse ex fuga, quas
                    reiciendis quisquam. Cupiditate, eum nesciunt!
                </div>
            </article>
            <article className="mb-3 p-3 bg-light rounded-1">
                <div className="usuario-redactor d-flex">
                    <img id="foto-redactor" src={fotoPerfil1    } alt="foto de perfil" />
                    <div className="nombre-redactor"><b>Tú</b></div>
                </div>
                <textarea name="comentario-redactor" id="textarea" placeholder="Escribe un comentario"></textarea>
                <label>
                    <button type="button" id="enviar-comentario">Comentar</button>
                </label>
            </article>
        </section>
        <section id="reserva-responsive-section">
            <h2 className="text-center p-2 fs-2 text-success">Realiza tu reserva</h2>
            <div className="shadow-lg py-3">
                <article className="d-flex gap-1 justify-content-center" id="reserva-dias">
                    <button className="">
                        <span>LUN</span>
                        <span>30</span>
                        <span>Junio</span>
                    </button>
                    <button className="">
                        <span>MAR</span>
                        <span>1</span>
                        <span>JUL</span>
                    </button>
                    <button className="">
                        <span>MIE</span>
                        <span>2</span>
                        <span>JUL</span>
                    </button>
                    <button className="">
                        <span>JUE</span>
                        <span>3</span>
                        <span>JUL</span>
                    </button>
                    <button className="">
                        <span>VIE</span>
                        <span>4</span>
                        <span>JUL</span>
                    </button>
                </article>
                <h2 className="text-center m-3 fs-5 text-primary">Horarios Disponibles</h2>
                <div className="container text-center gap-3" id="contenedor-grid">
                    <div className="row">
                        <div className="col">
                            11:00
                        </div>
                        <div className="col">
                            13:00
                        </div>
                        <div className="col">
                            15:00
                        </div>
                        <div className="col">
                            16:00
                        </div>
                        <div className="col">
                            17:00
                        </div>
                    </div>
                    <div className="row">
                        <div className="col">
                            19:00
                        </div>
                        <div className="col">
                            20:00
                        </div>
                        <div className="col">
                            22:00
                        </div>
                        <div className="col">
                            23:00
                        </div>
                        <div className="col">
                            1:00
                        </div>
                    </div>
                </div>
            </div>
            <article>
                <h3 className="p-2 mt-4 text-success text-center">Selecciona la cancha</h3>
                <div className="canchas-responsive p-3" id="cancha1-reserva-responsive">
                    <h3>Cancha 1</h3>
                    <div id="cancha1-responsive">
                        <a href="../Pages/404Page.html" className="d-flex flex-column">
                            <span><b>$30000</b></span>
                            <span><b>60 min</b></span>
                        </a>
                    </div>
                </div>
                <div className="canchas-responsive p-3" id="cancha2-reserva-responsive">
                    <h3>Cancha 2</h3>
                    <div id="cancha1-responsive">
                        <a href="../Pages/404Page.html" className="d-flex flex-column">
                            <span><b>$30000</b></span>
                            <span><b>60 min</b></span>
                        </a>
                    </div>
                </div>
            </article>
        </section>
    </div>
  )
}
