package com.srm.crud.service;

import com.srm.crud.dto.UserDTO;
import com.srm.crud.model.User;

import java.util.List;

public interface UserService {
    UserDTO createUser(User user);
    List<UserDTO> getAllUsers();
    UserDTO getUserById(Long id);
    UserDTO updateUser(Long id, User userDetails);
    String deleteUser(Long id);

}