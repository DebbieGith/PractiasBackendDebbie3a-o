//Creo un array de metodos
const branchesController = {};

//Import del Schema de la coleccion
//que vamos a ocupar
import branchesModel from "../models/branches.js"

//SELECT
branchesController.getBranches = async (req, res) => {
    const branches = await branchesModel.find()
    res.json(branches)
};

//INSERTAR
 branchesController.insertBranches = async (req, res) => {
    // #1 Solicitamos los campos
    const {name, adress, schedule, isActive} = req.body;

    const newBranch = new branchesModel({name, adress, schedule, isActive})

    await newBranch.save()

    res.json({message: "Branch save"})
 };

 //ELIMINAR
 branchesController.deleteBranches = async (req, res) => {
    await branchesModel.findByIdAndDelete(req.params.id)
    res.json({message: "Branch deleted"})
 };

//ACTUALIZAR
branchesController.updateBranches = async (req, res) => {
    // #1 Solicitamos los campos nuevos o valores nuevos
    const {name, adress, schedule, isActive} = req.body;
    await branchesModel.findByIdAndUpdate(req.params.id, {
        name,
        adress,
        schedule,
        isActive}, {new: true})

     res.json({message: "Branch updated"})
};


export default branchesController;