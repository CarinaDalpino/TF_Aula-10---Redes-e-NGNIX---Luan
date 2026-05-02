


import { Router } from "express";

import ListAddressController from "../../app/Controllers/AddressApi/ListAddressController.js";
import GetAddressController from "../../app/Controllers/AddressApi/GetAddressController.js";
import CreateAddressController from "../../app/Controllers/AddressApi/CreateAddressController.js";
import UpdateAddressController from "../../app/Controllers/AddressApi/UpdateAddressController.js";
import DeleteAddressController from "../../app/Controllers/AddressApi/DeleteAddressController.js";

export default (() => {
    const router = Router();

    // LISTAR TODOS
    router.get("/", ListAddressController);

    // BUSCAR POR ID
    router.get("/:id", GetAddressController);

    // CRIAR
    router.post("/", CreateAddressController);

    // ATUALIZAR
    router.put("/:id", UpdateAddressController);

    // DELETAR
    router.delete("/:id", DeleteAddressController);

    return router;
})();