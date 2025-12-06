export const idlFactory = ({ IDL }) => {
  return IDL.Service({ 'initValue' : IDL.Func([], [], []) });
};
export const init = ({ IDL }) => { return []; };
