/* Game-specific placeholder configuration.
   Edit this file to change the sections/options shown in the icon dock.
   Each game should use a unique data-game-id on its body element. */
window.GAME_MENU_CONFIG = [
  {id:"locations",label:"Locations",icon:"📍",description:"Placeholder for places, bases, stations or terminals.",options:[
    {id:"overview",label:"Overview",icon:"🗺️",description:"Open the locations overview."},
    {id:"manage",label:"Manage locations",icon:"🏢",description:"Manage owned locations."}
  ]},
  {id:"units",label:"Units",icon:"🚘",description:"Placeholder for vehicles, aircraft, equipment or teams.",options:[
    {id:"overview",label:"Unit overview",icon:"🚘",description:"View available and active units."},
    {id:"purchase",label:"Acquire units",icon:"＋",description:"Open the unit purchase screen."}
  ]},
  {id:"operations",label:"Operations",icon:"📋",description:"Placeholder for missions, jobs, flights or tasks.",options:[
    {id:"active",label:"Active operations",icon:"📂",description:"View current operations."},
    {id:"history",label:"History",icon:"🕘",description:"Review completed operations."}
  ]},
  {id:"personnel",label:"Personnel",icon:"👥",description:"Placeholder for staff, crews, pilots or employees.",options:[
    {id:"roster",label:"Personnel roster",icon:"👤",description:"View and manage personnel."}
  ]}
];