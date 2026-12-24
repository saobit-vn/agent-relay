#![no_std]
// Agent Relay v1. State codes and event codes follow the README tables.
// The invalid sentinel cannot be interpreted as a successful handoff.
#[panic_handler]
fn panic(_: &core::panic::PanicInfo<'_>) -> ! { loop {} }

#[no_mangle]
pub extern "C" fn step(state:u32,event:u32)->u32 {
    if state>5 || event>6 { return 255; }
    if state==5 || event==6 { return 5; }
    match event {
        0 => if state==0 {1} else {state},
        1 => if state<2 {0} else {5},
        2 => if state==1 {2} else {5},
        3 => if state>=2 {state} else {5},
        4 => if state==2 {3} else if state>=3 {state} else {5},
        5 => if state>=3 {4} else {5},
        _ => 255
    }
}
