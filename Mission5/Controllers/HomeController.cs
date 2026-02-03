using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Mission5.Models;

namespace Mission5.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }
    
    public IActionResult Calculator()
    {
        return View();
    }
    
}