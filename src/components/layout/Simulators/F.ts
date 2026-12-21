import fType from "./FType";

export default interface F{
    type: fType;
    value: number;
    initialMonth: number;
    finalMonth?: number;
}