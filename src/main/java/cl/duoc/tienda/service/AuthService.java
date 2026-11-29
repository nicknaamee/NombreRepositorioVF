package cl.duoc.tienda.service;

import cl.duoc.tienda.dto.AuthResponseDTO;
import cl.duoc.tienda.dto.LoginRequestDTO;
import cl.duoc.tienda.dto.RegisterRequestDTO;
import cl.duoc.tienda.dto.UsuarioResponseDTO;
import cl.duoc.tienda.entity.Rol;
import cl.duoc.tienda.entity.Usuario;
import cl.duoc.tienda.exception.NegocioException;
import cl.duoc.tienda.exception.RecursoNoEncontradoException;
import cl.duoc.tienda.repository.UsuarioRepository;
import cl.duoc.tienda.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Servicio de autenticacion y registro de usuarios.
 * - login: valida con Spring Security (BCrypt) y emite JWT.
 * - register/registro: crea siempre con rol CLIENTE (el frontend no puede
 * elegir el rol).
 * - obtenerPerfilActual: retorna los datos publicos del usuario identificado
 * por su JWT.
 *
 * La respuesta de login/registro incluye { "token": "...", "usuario": { ... } }
 * que es la estructura que espera api.js (pedirRest ->
 * sessionStorage.setItem(token) -> return data.usuario).
 */
@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    /**
     * Valida credenciales con Spring Security y retorna { token, usuario }.
     * El campo "clave" enviado por el frontend se mapea a "password" via @JsonAlias
     * en el DTO.
     */
    public AuthResponseDTO login(LoginRequestDTO request) {
        String email = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword()));
        Usuario usuario = usuarioRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado."));
        return AuthResponseDTO.crear(jwtService.generarToken(usuario), usuario);
    }

    /**
     * Registra publicamente un nuevo cliente.
     * El rol siempre es CLIENTE; el frontend envia { email, clave, nombre, ... }.
     */
    public AuthResponseDTO register(RegisterRequestDTO request) {
        String email = request.getEmail().trim().toLowerCase();
        String run = normalizarRun(request.getRun());

        if (usuarioRepository.existsByEmailIgnoreCase(email)) {
            throw new NegocioException("Ya existe una cuenta registrada con ese correo.", HttpStatus.CONFLICT);
        }
        if (run != null && usuarioRepository.existsByRunIgnoreCase(run)) {
            throw new NegocioException("Ya existe una cuenta registrada con ese RUN.", HttpStatus.CONFLICT);
        }

        Usuario nuevo = new Usuario();
        nuevo.setNombre(request.getNombre().trim());
        nuevo.setApellidos(textoSeguro(request.getApellidos()));
        nuevo.setRun(run);
        nuevo.setEmail(email);
        nuevo.setPassword(passwordEncoder.encode(request.getPassword()));
        nuevo.setFecha(textoSeguro(request.getFecha()));
        nuevo.setRegion(textoSeguro(request.getRegion()));
        nuevo.setComuna(textoSeguro(request.getComuna()));
        nuevo.setDireccion(textoSeguro(request.getDireccion()));
        nuevo.setRol(Rol.CLIENTE);

        Usuario guardado = usuarioRepository.save(nuevo);
        return AuthResponseDTO.crear(jwtService.generarToken(guardado), guardado);
    }

    /**
     * Retorna el perfil del usuario autenticado. Usado en GET /api/v1/auth/me.
     */
    public UsuarioResponseDTO obtenerPerfilActual(String email) {
        Usuario usuario = usuarioRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado."));
        return UsuarioResponseDTO.desdeEntidad(usuario);
    }

    private String normalizarRun(String run) {
        return (run == null || run.isBlank()) ? null : run.trim().toUpperCase();
    }

    private String textoSeguro(String valor) {
        return valor == null ? "" : valor.trim();
    }
}
