set(MCUI_INCLUDE_DIR "${CMAKE_CURRENT_LIST_DIR}/src" CACHE PATH "Path to mcui headers" FORCE)
set(MCUI_SOURCES
  "${CMAKE_CURRENT_LIST_DIR}/src/mcui.cpp"
  "${CMAKE_CURRENT_LIST_DIR}/src/mcui_icon.cpp"
  "${CMAKE_CURRENT_LIST_DIR}/src/mcui_widgets.cpp"
  CACHE INTERNAL "mcui source files"
)
